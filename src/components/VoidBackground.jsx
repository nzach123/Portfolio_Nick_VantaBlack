import { useRef, useState, useCallback, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { VoidMaterial, BLOB_COUNT } from './VoidMaterial'

// Simple 2D Perlin-like noise for organic drift
const noise2D = (x, y) => {
  const X = Math.floor(x) & 255
  const Y = Math.floor(y) & 255
  const xf = x - Math.floor(x)
  const yf = y - Math.floor(y)

  const hash = (n) => {
    const s = Math.sin(n) * 43758.5453123
    return s - Math.floor(s)
  }

  const a = hash(X + Y * 57)
  const b = hash(X + 1 + Y * 57)
  const c = hash(X + (Y + 1) * 57)
  const d = hash(X + 1 + (Y + 1) * 57)

  const u = xf * xf * (3 - 2 * xf)
  const v = yf * yf * (3 - 2 * yf)

  return a * (1 - u) * (1 - v) + b * u * (1 - v) + c * (1 - u) * v + d * u * v
}

// Smoothstep utility
const smoothstep = (edge0, edge1, x) => {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)))
  return t * t * (3 - 2 * t)
}

// Generate initial blob data with varying sizes
const generateInitialBlobs = () => {
  const positions = []
  const velocities = []
  const sizes = []

  // Size distribution: a few large, many medium, some small
  const sizeDistribution = [
    0.5, 0.45, 0.4,           // 3 large
    0.35, 0.32, 0.30, 0.28,   // 4 medium-large
    0.25, 0.22, 0.20, 0.18,   // 4 medium
    0.15, 0.13, 0.11, 0.10    // 4 small
  ]

  for (let i = 0; i < BLOB_COUNT; i++) {
    // Spread blobs in a circular pattern
    const angle = (i / BLOB_COUNT) * Math.PI * 2 + Math.random() * 0.5
    const radius = 0.5 + Math.random() * 1.0

    positions.push(new THREE.Vector3(
      Math.cos(angle) * radius,
      Math.sin(angle) * radius,
      0
    ))
    velocities.push(new THREE.Vector3(0, 0, 0))
    sizes.push(sizeDistribution[i])
  }

  return { positions, velocities, sizes }
}

const Scene = ({ isMobile }) => {
  const meshRef = useRef()
  const { viewport } = useThree()
  const frameCount = useRef(0)

  // Blob physics state
  const blobState = useRef(generateInitialBlobs())

  // Smooth mouse tracking
  const mouseCurrent = useRef(new THREE.Vector2(0, 0))

  // Pre-allocate arrays for shader uniforms
  const positionsArray = useRef(new Float32Array(BLOB_COUNT * 3))
  const sizesArray = useRef(new Float32Array(BLOB_COUNT))

  useFrame((state) => {
    if (!meshRef.current || !meshRef.current.material) return

    frameCount.current++
    const material = meshRef.current.material
    const time = state.clock.elapsedTime

    // Update time and mobile uniforms
    material.uTime = time
    material.uIsMobile = isMobile
    material.uFrameCount = frameCount.current

    // Smooth mouse lerp
    mouseCurrent.current.lerp(state.pointer, 0.03)
    material.uMouse.copy(mouseCurrent.current)

    // Convert mouse to 3D world position for physics
    const mousePos3D = new THREE.Vector3(
      mouseCurrent.current.x * 2.0,
      mouseCurrent.current.y * 1.5,
      0.0
    )

    // Blob physics
    const blobs = blobState.current

    for (let i = 0; i < BLOB_COUNT; i++) {
      const pos = blobs.positions[i]
      const vel = blobs.velocities[i]

      // Perlin noise drift (slow, organic)
      const noiseX = (noise2D(time * 0.08 + i * 100, i * 50) * 2 - 1) * 0.015
      const noiseY = (noise2D(i * 50, time * 0.08 + i * 100) * 2 - 1) * 0.015
      vel.x += noiseX
      vel.y += noiseY

      // Subtle swirling turbulence
      const dist = pos.length()
      if (dist > 0.1) {
        const swirl = 0.006
        vel.x += -pos.y * swirl
        vel.y += pos.x * swirl
      }

      // Magnetic mouse repulsion
      const toMouse = new THREE.Vector3().subVectors(pos, mousePos3D)
      const mouseDist = toMouse.length()
      const repelRadius = 1.2
      if (mouseDist < repelRadius && mouseDist > 0.01) {
        const strength = smoothstep(repelRadius, 0.1, mouseDist) * 0.12
        toMouse.normalize().multiplyScalar(strength)
        vel.add(toMouse)
      }

      // Inter-blob repulsion (tuned for separation)
      for (let j = 0; j < BLOB_COUNT; j++) {
        if (i === j) continue
        const other = blobs.positions[j]
        const diff = new THREE.Vector3().subVectors(pos, other)
        const d = diff.length()
        // Increased separation multiplier (1.8 -> 2.2)
        const minDist = (blobs.sizes[i] + blobs.sizes[j]) * 2.2
        if (d < minDist && d > 0.01) {
          // Stronger kick (0.015 -> 0.025)
          diff.normalize().multiplyScalar((minDist - d) * 0.025)
          vel.add(diff)
        }
      }

      // Center attractor - constant pull toward center
      vel.x -= pos.x * 0.02
      vel.y -= pos.y * 0.02

      // Damping (heavy resistance)
      vel.multiplyScalar(0.7)

      // Apply velocity
      pos.add(vel)

      // Clamp to viewport bounds
      pos.x = THREE.MathUtils.clamp(pos.x, -2.5, 2.5)
      pos.y = THREE.MathUtils.clamp(pos.y, -1.8, 1.8)

      // Update shader uniform arrays
      positionsArray.current[i * 3] = pos.x
      positionsArray.current[i * 3 + 1] = pos.y
      positionsArray.current[i * 3 + 2] = pos.z
      sizesArray.current[i] = blobs.sizes[i]
    }

    // Pass arrays to shader
    material.uBlobPositions = positionsArray.current
    material.uBlobSizes = sizesArray.current
  })

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[viewport.width, viewport.height]} />
      <voidMaterial />
    </mesh>
  )
}

const VoidBackground = () => {
  const [contextLost, setContextLost] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [isLowPerf, setIsLowPerf] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(mediaQuery.matches)

    // Detect mobile
    setIsMobile('ontouchstart' in window || navigator.maxTouchPoints > 0)

    // Detect weak GPU
    try {
      const canvas = document.createElement('canvas')
      const gl = canvas.getContext('webgl')
      if (gl) {
        const debugInfo = gl.getExtension('WEBGL_debug_renderer_info')
        if (debugInfo) {
          const renderer = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL).toLowerCase()
          const weakGPUs = ['mali-4', 'adreno 3', 'powervr sgx', 'apple a7', 'apple a8']
          if (weakGPUs.some(gpu => renderer.includes(gpu))) {
            setIsLowPerf(true)
          }
        }
      }
    } catch (e) {
      // Ignore detection errors, default to high perf
    }

    const handler = (event) => setPrefersReducedMotion(event.matches)
    mediaQuery.addEventListener('change', handler)
    return () => mediaQuery.removeEventListener('change', handler)
  }, [])

  const handleContextLost = useCallback((event) => {
    event.preventDefault()
    setContextLost(true)
  }, [])

  const handleContextRestored = useCallback(() => {
    setContextLost(false)
  }, [])

  const containerStyle = {
    width: '100vw',
    height: '100vh',
    position: 'fixed',
    top: 0,
    left: 0,
    zIndex: -1,
    background: '#000',
  }

  if (contextLost || prefersReducedMotion || isLowPerf) {
    return (
      <div
        style={{
          ...containerStyle,
          background: 'radial-gradient(circle at 50% 50%, #0a0a0a 0%, #000 100%)'
        }}
        data-testid="void-bg-fallback"
        aria-hidden="true"
      />
    )
  }

  return (
    <div
      style={containerStyle}
      data-testid="void-bg"
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 0, 2], fov: 75 }}
        dpr={Math.min(window.devicePixelRatio, 1.5)} // Clamp DPR for performance
        eventSource={document.getElementById('root')}
        eventPrefix="client"
        onCreated={({ gl }) => {
          const canvas = gl.domElement
          canvas.addEventListener('webglcontextlost', handleContextLost, false)
          canvas.addEventListener('webglcontextrestored', handleContextRestored, false)
        }}
      >
        <Scene isMobile={isMobile} />
      </Canvas>
    </div>
  )
}

export default VoidBackground
