import { shaderMaterial } from '@react-three/drei'
import * as THREE from 'three'
import { extend } from '@react-three/fiber'

// Create default blob data (15 blobs)
const BLOB_COUNT = 15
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
    uniform vec3 uBlobPositions[15];
    uniform float uBlobSizes[15];
    uniform int uBlobCount;
    uniform bool uIsMobile;
    uniform int uFrameCount;

    // Crease detection: find two closest blob distances
    vec2 findTwoClosest(vec3 p) {
      float d1 = 1000.0;
      float d2 = 1000.0;
      
      for (int i = 0; i < 15; i++) {
        if (i >= uBlobCount) break;
        
        // Breathing animation
        float breath = uBlobSizes[i] + sin(uTime * 0.3 + float(i) * 0.7) * 0.02;
        
        // Sphere SDF
        float d = length(p - uBlobPositions[i]) - breath;
        
        if (d < d1) {
          d2 = d1;
          d1 = d;
        } else if (d < d2) {
          d2 = d;
        }
      }
      
      return vec2(d1, d2);
    }

    // Scene SDF (hard min for distinct boundaries)
    float map(vec3 p) {
      float d = 1000.0;
      
      for (int i = 0; i < 15; i++) {
        if (i >= uBlobCount) break;
        float breath = uBlobSizes[i] + sin(uTime * 0.3 + float(i) * 0.7) * 0.02;
        float blobDist = length(p - uBlobPositions[i]) - breath;
        d = min(d, blobDist);
      }
      
      return d;
    }

    void main() {
      vec2 uv = vUv * 2.0 - 1.0;
      vec3 ro = vec3(0.0, 0.0, 2.5);
      vec3 rd = normalize(vec3(uv, -1.5));

      // Raymarching
      float t = 0.0;
      // Reduced iterations on mobile
      int maxSteps = uIsMobile ? 25 : 35;
      
      for (int i = 0; i < 35; i++) {
        if (i >= maxSteps) break;
        
        vec3 p = ro + rd * t;
        float d = map(p);
        if (d < 0.001 || t > 8.0) break;
        t += d;
      }

      // Dark base color
      vec3 col = vec3(0.0);

      if (t < 8.0) {
        vec3 p = ro + rd * t;

        // Calculate normal
        vec2 e = vec2(0.001, 0.0);
        vec3 n = normalize(vec3(
          map(p + e.xyy) - map(p - e.xyy),
          map(p + e.yxy) - map(p - e.yxy),
          map(p + e.yyx) - map(p - e.yyx)
        ));

        // Crease shadow where blobs meet
        // Half-rate detection on mobile
        float crease = 1.0;
        // GLSL 100/300 es modulus: float(uFrameCount)
        // Using int modulo
        if (!uIsMobile || (uFrameCount - (uFrameCount / 2) * 2) == 0) {
          vec2 dists = findTwoClosest(p);
          crease = smoothstep(0.0, 0.12, dists.y - dists.x);
        }

        // Enhanced Fresnel rim light (brighter, sharper)
        float fresnel = pow(1.0 - max(dot(n, -rd), 0.0), 2.5);
        col = vec3(fresnel * 0.85);

        // Apply crease darkening
        col *= 0.3 + crease * 0.7;

        // Subtle diffuse for depth
        float diff = max(dot(n, normalize(vec3(1.0, 1.0, 1.0))), 0.0);
        col += diff * 0.02;

        // Soft ambient occlusion
        float ao = smoothstep(0.0, 0.5, map(p + n * 0.1));
        col *= 0.8 + ao * 0.2;
      }

      gl_FragColor = vec4(col, 1.0);
    }
  `
)

extend({ VoidMaterial })

export { VoidMaterial, BLOB_COUNT }