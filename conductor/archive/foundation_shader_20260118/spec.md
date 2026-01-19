# Track Spec: Project Foundation & Core Shader Development

## Overview
Initialize the project infrastructure and build the core visual identity: the "Void" background featuring a metaball shader. This shader represents the "cutting through noise" value proposition.

## Goals
- Stable Vite + React + R3F environment.
- Custom GLSL shader for metaballs.
- High-performance rendering with mobile fallbacks.
- Accessible foundation (reduced motion, semantic HTML).

## Technical Requirements
- **Framework:** React 18, Vite 5.
- **3D:** Three.js, React-Three-Fiber, @react-three/drei.
- **Shader:** Custom GLSL fragment shader using Raymarched SDFs.
- **Features:** Mouse tracking (lerped), Fresnel rim light, Noise grain, Context loss handling.

## Quality Standards
- >80% code coverage.
- WCAG AA accessibility compliance.
- 60fps performance on modern devices.
