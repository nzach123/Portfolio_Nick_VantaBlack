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

    // Smooth minimum for organic blob merging
    float smin(float a, float b, float k) {
      float h = max(k - abs(a - b), 0.0) / k;
      return min(a, b) - h * h * k * 0.25;
    }

    // Signed distance function for sphere
    float sdSphere(vec3 p, float r) {
      return length(p) - r;
    }

    // Scene SDF with all blobs
    float map(vec3 p) {
      float d = 1000.0; // Start with large distance
      
      for (int i = 0; i < 15; i++) {
        if (i >= uBlobCount) break;
        
        // Breathing animation (phase-offset sine waves)
        float breath = uBlobSizes[i] + sin(uTime * 0.3 + float(i) * 0.7) * 0.02;
        
        // Blob SDF
        float blobDist = sdSphere(p - uBlobPositions[i], breath);
        
        // Soft blend (k=0.35 for visible separation)
        d = smin(d, blobDist, 0.35);
      }
      
      return d;
    }

    void main() {
      vec2 uv = vUv * 2.0 - 1.0;
      vec3 ro = vec3(0.0, 0.0, 2.5);
      vec3 rd = normalize(vec3(uv, -1.5));

      // Raymarching (reduced iterations for performance with more blobs)
      float t = 0.0;
      for (int i = 0; i < 35; i++) {
        vec3 p = ro + rd * t;
        float d = map(p);
        if (d < 0.001 || t > 8.0) break;
        t += d;
      }

      // Dark base color
      vec3 col = vec3(0.0);

      if (t < 8.0) {
        vec3 p = ro + rd * t;

        // Calculate normal via gradient
        vec2 e = vec2(0.001, 0.0);
        vec3 n = normalize(vec3(
          map(p + e.xyy) - map(p - e.xyy),
          map(p + e.yxy) - map(p - e.yxy),
          map(p + e.yyx) - map(p - e.yyx)
        ));

        // Soft Fresnel rim light (monochrome, elegant)
        float fresnel = pow(1.0 - max(dot(n, -rd), 0.0), 2.0);
        col = vec3(fresnel * 0.35);

        // Subtle diffuse for depth
        float diff = max(dot(n, normalize(vec3(1.0, 1.0, 1.0))), 0.0);
        col += diff * 0.02;

        // Soft ambient occlusion at edges
        float ao = smoothstep(0.0, 0.5, map(p + n * 0.1));
        col *= 0.7 + ao * 0.3;
      }

      gl_FragColor = vec4(col, 1.0);
    }
  `
)

extend({ VoidMaterial })

export { VoidMaterial, BLOB_COUNT }