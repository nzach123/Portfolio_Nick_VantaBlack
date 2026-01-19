import { Canvas } from '@react-three/fiber'

const VoidBackground = () => {
  return (
    <div 
      style={{ width: '100%', height: '100%', position: 'fixed', top: 0, left: 0 }}
      data-testid="void-bg"
    >
      <Canvas>
        <mesh>
          <planeGeometry args={[2, 2]} />
          <meshBasicMaterial color="black" />
        </mesh>
      </Canvas>
    </div>
  )
}

export default VoidBackground
