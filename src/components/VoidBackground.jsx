import { useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { VoidMaterial } from './VoidMaterial'

const Scene = () => {
  const meshRef = useRef()
  const targetMouse = useRef(new THREE.Vector2(0, 0))
  const { viewport } = useThree()

  useFrame((state) => {
    if (meshRef.current && meshRef.current.material) {
      // Update time
      meshRef.current.material.uTime = state.clock.elapsedTime
      
      // Lerp mouse position
      meshRef.current.material.uMouse.lerp(targetMouse.current, 0.05)
    }
  })

  return (
    <mesh 
      ref={meshRef} 
      onPointerMove={(e) => {
        targetMouse.current.set(e.pointer.x, e.pointer.y)
      }}
    >
      <planeGeometry args={[viewport.width, viewport.height]} />
      <voidMaterial />
    </mesh>
  )
}

const VoidBackground = () => {
  return (
    <div 
      style={{ 
        width: '100vw', 
        height: '100vh', 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        zIndex: -1,
        background: '#0A0A0F'
      }}
      data-testid="void-bg"
      aria-hidden="true"
    >
      <Canvas camera={{ position: [0, 0, 2], fov: 75 }}>
        <Scene />
      </Canvas>
    </div>
  )
}

export default VoidBackground