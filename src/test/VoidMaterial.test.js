import { describe, it, expect } from 'vitest'
import { VoidMaterial } from '../components/VoidMaterial'

describe('VoidMaterial', () => {
  it('has uTime and uMouse uniforms', () => {
    const material = new VoidMaterial()
    expect(material.uniforms).toHaveProperty('uTime')
    expect(material.uniforms).toHaveProperty('uMouse')
  })

  it('contains the expected GLSL functions and logic', () => {
    const material = new VoidMaterial()
    expect(material.fragmentShader).toContain('findTwoClosest')
    expect(material.fragmentShader).toContain('uIsMobile')
  })
})
