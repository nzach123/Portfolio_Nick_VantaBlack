import { shaderMaterial } from '@react-three/drei'
import * as THREE from 'three'
import { extend } from '@react-three/fiber'

const VoidMaterial = shaderMaterial(
  {
    uTime: 0,
    uMouse: new THREE.Vector2(0, 0),
    uResolution: new THREE.Vector2(0, 0),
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
    uniform vec2 uResolution;

    float smin(float a, float b, float k) {
        float h = max(k - abs(a - b), 0.0) / k;
        return min(a, b) - h * h * k * (1.0 / 4.0);
    }

    float sdSphere(vec3 p, float r) {
        return length(p) - r;
    }

    float map(vec3 p) {
        // Center ball
        float d = sdSphere(p - vec3(0.0, sin(uTime * 0.5) * 0.2, 0.0), 0.5);
        
        // Mouse ball (projected roughly)
        vec3 mousePos = vec3(uMouse * 2.0, 0.5);
        float d2 = sdSphere(p - mousePos, 0.4);
        
        // Extra ball
        float d3 = sdSphere(p - vec3(cos(uTime), sin(uTime), 0.0) * 0.8, 0.2);
        
        return smin(d, smin(d2, d3, 0.4), 0.4);
    }

    void main() {
        vec2 uv = vUv * 2.0 - 1.0;
        vec3 ro = vec3(0.0, 0.0, 2.0);
        vec3 rd = normalize(vec3(uv, -1.5));
        
        float t = 0.0;
        for(int i = 0; i < 40; i++) {
            vec3 p = ro + rd * t;
            float d = map(p);
            if(d < 0.001 || t > 10.0) break;
            t += d;
        }
        
        vec3 col = vec3(0.04, 0.04, 0.06); // Dark base
        
        if(t < 10.0) {
            vec3 p = ro + rd * t;
            vec3 n = normalize(vec3(
                map(p + vec3(0.001, 0.0, 0.0)) - map(p - vec3(0.001, 0.0, 0.0)),
                map(p + vec3(0.0, 0.001, 0.0)) - map(p - vec3(0.0, 0.001, 0.0)),
                map(p + vec3(0.0, 0.0, 0.001)) - map(p - vec3(0.0, 0.0, 0.001))
            ));
            
            // Fresnel / Rim light
            float fresnel = pow(1.0 - max(dot(n, -rd), 0.0), 3.0);
            col = mix(col, vec3(0.2, 0.5, 1.0), fresnel * 0.5);
            
            // Simple shading
            float diff = max(dot(n, normalize(vec3(1.0, 1.0, 1.0))), 0.0);
            col += diff * 0.05;
        }

        // Noise grain
        float noise = fract(sin(dot(uv, vec2(12.9898, 78.233))) * 43758.5453);
        col += (noise - 0.5) * 0.02;

        gl_FragColor = vec4(col, 1.0);
    }
  `
)

extend({ VoidMaterial })

export { VoidMaterial }