// Loaded lazily by ShaderBg. Kept in its own chunk because it pulls in three.js.
import { ShaderGradientCanvas, ShaderGradient } from '@shadergradient/react'
import type { ShaderPreset } from './ShaderBg'

export default function ShaderGradientScene({ color1, color2, color3, speed = 0.25, strength = 3.2, density = 1.3 }: ShaderPreset) {
  return (
    <ShaderGradientCanvas style={{ position: 'absolute', inset: 0 }} pixelDensity={1} fov={45} pointerEvents="none">
      <ShaderGradient
        type="waterPlane"
        animate="on"
        color1={color1}
        color2={color2}
        color3={color3}
        uSpeed={speed}
        uStrength={strength}
        uDensity={density}
        uFrequency={5.5}
        uAmplitude={1}
        cDistance={3.6}
        cPolarAngle={90}
        cAzimuthAngle={180}
        positionX={0}
        positionY={0}
        positionZ={0}
        rotationX={50}
        rotationY={0}
        rotationZ={-60}
        lightType="3d"
        brightness={1.15}
        envPreset="city"
        reflection={0.1}
        grain="on"
      />
    </ShaderGradientCanvas>
  )
}
