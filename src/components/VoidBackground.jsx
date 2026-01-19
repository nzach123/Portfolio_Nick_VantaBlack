import { useRef, useState, useCallback, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { VoidMaterial } from './VoidMaterial'

const Scene = () => {
  const meshRef = useRef()
  const { viewport } = useThree()

  useFrame((state) => {
    if (meshRef.current && meshRef.current.material) {
      meshRef.current.material.uTime = state.clock.elapsedTime
      meshRef.current.material.uMouse.lerp(state.pointer, 0.05)
    }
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

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(mediaQuery.matches)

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
    background: '#0A0A0F',
  }

  // Static fallback if WebGL fails, context is lost, or user prefers reduced motion
  if (contextLost || prefersReducedMotion) {
    return (
      <div 
        style={{
          ...containerStyle,
          background: 'radial-gradient(circle at 50% 50%, #14141A 0%, #0A0A0F 100%)'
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
        eventSource={document.getElementById('root')}
        eventPrefix="client"
        onCreated={({ gl }) => {
          const canvas = gl.domElement
          canvas.addEventListener('webglcontextlost', handleContextLost, false)
          canvas.addEventListener('webglcontextrestored', handleContextRestored, false)
        }}
      >
        <Scene />
      </Canvas>
    </div>
  )
}

export default VoidBackground
