import { shaderMaterial } from '@react-three/drei'
import * as THREE from 'three'
import { extend } from '@react-three/fiber'

// Create default blob data (12 blobs)
const BLOB_COUNT = 12
const defaultBlobPositions = new Float32Array(BLOB_COUNT * 3)
const defaultBlobSizes = new Float32Array(BLOB_COUNT)

for (let i = 0; i < BLOB_COUNT; i++) {
  defaultBlobPositions[i * 3] = 0
  defaultBlobPositions[i * 3 + 1] = 0
  defaultBlobPositions[i * 3 + 2] = 0
  defaultBlobSizes[i] = 0.3
}

const VoidMaterial = shaderMaterial(
  {
    uTime: 0,
    uMouse: new THREE.Vector2(0, 0),
    uBlobPositions: defaultBlobPositions,
    uBlobSizes: defaultBlobSizes,
    uBlobCount: BLOB_COUNT,
    uIsMobile: false,
    uFrameCount: 0,
  },
  // vertex shader
  `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  // fragment shader
  `
    varying vec2 vUv;
    uniform float uTime;
    uniform vec2 uMouse;
    uniform vec3 uBlobPositions[12];
    uniform float uBlobSizes[12];
    uniform int uBlobCount;
    uniform bool uIsMobile;

    // Polynomial smooth min (k = 0.1)
    float smin(float a, float b, float k) {
      float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
      return mix(b, a, h) - k * h * (1.0 - h);
    }

    // Color palette function
    vec3 palette(float t) {
      // Pink, Blue, Rainbow shift
      vec3 a = vec3(0.5, 0.5, 0.5);
      vec3 b = vec3(0.5, 0.5, 0.5);
      vec3 c = vec3(1.0, 1.0, 1.0);
      vec3 d = vec3(0.00, 0.33, 0.67);
      return a + b * cos(6.28318 * (c * t + d));
    }

    // Scene SDF (Smooth min for melting)
    float map(vec3 p) {
      float d = 1000.0;
      float k = 0.5; // Smoothness factor (High for very goopy liquid)
      
      for (int i = 0; i < 12; i++) {
        if (i >= uBlobCount) break;

        // Gentle breathing
        float breath = uBlobSizes[i] + sin(uTime * 0.5 + float(i) * 0.7) * 0.02;
        float blobDist = length(p - uBlobPositions[i]) - breath;

        if (i == 0) {
          d = blobDist;
        } else {
          d = smin(d, blobDist, k);
        }
      }
      return d;
    }

    // Calculate normal (Finite Difference)
    vec3 calcNormal(vec3 p) {
      vec2 e = vec2(0.001, 0.0);
      return normalize(vec3(
        map(p + e.xyy) - map(p - e.xyy),
        map(p + e.yxy) - map(p - e.yxy),
        map(p + e.yyx) - map(p - e.yyx)
      ));
    }

    void main() {
      vec2 uv = vUv * 2.0 - 1.0;

      // Camera setup
      vec3 ro = vec3(0.0, 0.0, 2.5); // Ray origin
      vec3 rd = normalize(vec3(uv, -1.5)); // Ray direction

      // Raymarching
      float t = 0.0;
      int maxSteps = uIsMobile ? 25 : 40; // Slightly higher steps for smooth blending
      float d = 0.0;
      
      for (int i = 0; i < 40; i++) {
        if (i >= maxSteps) break;
        vec3 p = ro + rd * t;
        d = map(p);
        if (d < 0.001 || t > 10.0) break;
        t += d;
      }

      vec3 col = vec3(0.0); // Black background

      if (t < 10.0) {
        vec3 p = ro + rd * t;
        vec3 n = calcNormal(p);

        // View vector
        vec3 v = -rd;

        // Light setup (Top-right warm light)
        vec3 lightPos = vec3(2.0, 2.0, 2.0);
        vec3 l = normalize(lightPos - p);

        // 1. Base wax color (Dark, oily base)
        vec3 baseColor = vec3(0.05, 0.02, 0.05);

        // 2. Diffuse (Subsurface feel - wrapping light)
        float diff = max(dot(n, l), 0.0);
        float wrapDiff = max(0.0, (dot(n, l) + 0.5) / 1.5); // Half-Lambert
        vec3 diffuse = wrapDiff * vec3(0.4, 0.1, 0.2); // Deep reddish wax

        // 3. Specular (Wet gloss)
        vec3 h = normalize(l + v);
        float spec = pow(max(dot(n, h), 0.0), 32.0);
        vec3 specular = vec3(1.0) * spec * 0.8;

        // 4. Rim Light (Pulsing Rainbow/Pink/Blue)
        float fresnel = pow(1.0 - max(dot(n, v), 0.0), 3.0);
        // Pulse time
        float pulse = uTime * 0.2;
        // Generate rainbow-ish color based on normal and time
        vec3 rimColor = palette(pulse + n.y * 0.5 + p.x * 0.2);

        // Add "hot spots" to rim
        rimColor *= 1.5;

        // Combine
        col = baseColor + diffuse + specular + (rimColor * fresnel);

        // Environmental reflection (Cheap fake)
        float ref = smoothstep(0.0, 1.0, n.y);
        col += vec3(0.1, 0.1, 0.2) * ref * 0.2;
      }

      // Vignette / Depth fade
      col *= 1.0 - smoothstep(2.0, 8.0, t);

      gl_FragColor = vec4(col, 1.0);
    }
  `
)

extend({ VoidMaterial })

export { VoidMaterial, BLOB_COUNT }
