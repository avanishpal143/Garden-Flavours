import { useRef, useMemo, Suspense } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Float, MeshTransmissionMaterial, OrbitControls, Stars } from '@react-three/drei'
import * as THREE from 'three'
import { motion } from 'framer-motion'

// ── Glass Jar ────────────────────────────────────────────────
function GlassJar() {
  const jarRef   = useRef()
  const lidRef   = useRef()
  const baseRef  = useRef()
  const fillRef  = useRef()
  const { mouse } = useThree()

  useFrame((state) => {
    const t = state.clock.elapsedTime

    if (jarRef.current) {
      jarRef.current.rotation.y = THREE.MathUtils.lerp(jarRef.current.rotation.y, mouse.x * 0.7, 0.035)
      jarRef.current.rotation.x = THREE.MathUtils.lerp(jarRef.current.rotation.x, -mouse.y * 0.22, 0.035)
    }

    const bob = Math.sin(t * 0.55) * 0.09

    if (baseRef.current)  baseRef.current.position.y  = bob - 0.82
    if (fillRef.current)  fillRef.current.position.y  = bob - 0.22
    if (lidRef.current) {
      lidRef.current.position.y = bob + 0.9
      if (jarRef.current) {
        lidRef.current.rotation.y = jarRef.current.rotation.y
        lidRef.current.rotation.x = jarRef.current.rotation.x
      }
    }
  })

  return (
    <group>
      {/* Jar body */}
      <mesh ref={jarRef} castShadow receiveShadow>
        <cylinderGeometry args={[0.56, 0.50, 1.65, 64, 1, true]} />
        <MeshTransmissionMaterial
          backside
          backsideThickness={0.1}
          samples={16}
          resolution={512}
          transmission={0.97}
          roughness={0.03}
          thickness={0.18}
          ior={1.5}
          chromaticAberration={0.05}
          anisotropy={0.3}
          distortion={0.1}
          distortionScale={0.25}
          temporalDistortion={0.05}
          color="#ddf0e6"
          attenuationColor="#9ecfb4"
          attenuationDistance={1.0}
          envMapIntensity={1.4}
        />
      </mesh>

      {/* Jar base disc */}
      <mesh ref={baseRef} position={[0, -0.82, 0]} castShadow>
        <cylinderGeometry args={[0.50, 0.50, 0.05, 64]} />
        <MeshTransmissionMaterial
          transmission={0.95}
          roughness={0.03}
          thickness={0.08}
          ior={1.5}
          color="#ddf0e6"
        />
      </mesh>

      {/* Fill — pickle content */}
      <mesh ref={fillRef} position={[0, -0.22, 0]}>
        <cylinderGeometry args={[0.48, 0.48, 1.05, 40]} />
        <meshStandardMaterial
          color="#b8691a"
          roughness={0.65}
          metalness={0.08}
          transparent
          opacity={0.88}
        />
      </mesh>

      {/* Lid cylinder */}
      <mesh ref={lidRef} position={[0, 0.9, 0]} castShadow>
        <cylinderGeometry args={[0.58, 0.58, 0.15, 40]} />
        <meshStandardMaterial
          color="#1a5c38"
          roughness={0.28}
          metalness={0.65}
          envMapIntensity={0.9}
        />
      </mesh>

      {/* Lid top cap */}
      <mesh position={[0, 0.975, 0]}>
        <cylinderGeometry args={[0.58, 0.58, 0.03, 40]} />
        <meshStandardMaterial color="#0f4a2c" roughness={0.22} metalness={0.75} />
      </mesh>

      {/* Label */}
      <mesh position={[0, -0.05, 0.51]} rotation={[0, 0, 0]}>
        <planeGeometry args={[0.88, 0.72]} />
        <meshStandardMaterial
          color="#f8f5ee"
          roughness={0.92}
          metalness={0}
          transparent
          opacity={0.92}
        />
      </mesh>

      {/* Label text lines (decorative) */}
      {[-0.06, 0.04, 0.12].map((y, i) => (
        <mesh key={i} position={[0, y, 0.515]}>
          <planeGeometry args={[0.55 - i * 0.1, 0.015]} />
          <meshStandardMaterial
            color={i === 0 ? '#0F6B43' : 'rgba(36,51,43,0.25)'}
            roughness={0.9}
          />
        </mesh>
      ))}
    </group>
  )
}

// ── Orbiting ingredient sphere ───────────────────────────────
function OrbitIngredient({ radius, speed, offset, color, size, yAmplitude = 0.28, ySpeed = 0.5 }) {
  const ref = useRef()

  useFrame((state) => {
    const t = state.clock.elapsedTime * speed + offset
    ref.current.position.x = Math.cos(t) * radius
    ref.current.position.z = Math.sin(t) * radius * 0.55
    ref.current.position.y = Math.sin(t * ySpeed) * yAmplitude
    ref.current.rotation.y += 0.015
    ref.current.rotation.x += 0.008
  })

  return (
    <mesh ref={ref} castShadow>
      <icosahedronGeometry args={[size, 1]} />
      <meshStandardMaterial
        color={color}
        roughness={0.38}
        metalness={0.12}
        emissive={color}
        emissiveIntensity={0.08}
      />
    </mesh>
  )
}

// ── Floating dust particles ──────────────────────────────────
function DustParticles() {
  const ref = useRef()
  const count = 180

  const { positions, sizes } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      const r = 1.8 + Math.random() * 1.2
      const angle = Math.random() * Math.PI * 2
      positions[i * 3]     = Math.cos(angle) * r * (0.8 + Math.random() * 0.4)
      positions[i * 3 + 1] = (Math.random() - 0.5) * 2.5
      positions[i * 3 + 2] = Math.sin(angle) * r * 0.5
      sizes[i] = 0.012 + Math.random() * 0.018
    }
    return { positions, sizes }
  }, [])

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.06
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.04) * 0.08
    }
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} args={[positions, 3]} />
        <bufferAttribute attach="attributes-size"     count={count} array={sizes}     itemSize={1} args={[sizes, 1]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.016}
        color="#c6a86b"
        transparent
        opacity={0.5}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

// ── Ground glow ──────────────────────────────────────────────
function GroundGlow() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.05, 0]} receiveShadow>
      <circleGeometry args={[1.5, 64]} />
      <meshStandardMaterial
        color="#0f6b43"
        transparent
        opacity={0.1}
        roughness={1}
      />
    </mesh>
  )
}

// ── Reactive point light following cursor ────────────────────
function CursorLight() {
  const lightRef = useRef()
  const { mouse } = useThree()

  useFrame(() => {
    if (lightRef.current) {
      lightRef.current.position.x = THREE.MathUtils.lerp(lightRef.current.position.x, mouse.x * 4, 0.06)
      lightRef.current.position.y = THREE.MathUtils.lerp(lightRef.current.position.y, mouse.y * 2 + 1, 0.06)
    }
  })

  return <pointLight ref={lightRef} intensity={1.2} color="#f5e8c0" distance={8} decay={2} />
}

// ── Full 3D Scene ────────────────────────────────────────────
function Scene() {
  return (
    <>
      <ambientLight intensity={0.55} color="#e8f0ea" />
      <directionalLight
        position={[5, 7, 4]}
        intensity={1.6}
        color="#fffaf2"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-near={0.1}
        shadow-camera-far={20}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
      />
      <directionalLight position={[-5, 2, -4]} intensity={0.35} color="#a0d4b8" />
      <pointLight position={[0, 3.5, 0]} intensity={0.5} color="#c6a86b" />
      <CursorLight />

      <Environment preset="studio" />

      <Stars radius={20} depth={8} count={400} factor={1.2} saturation={0} fade speed={0.4} />

      <Suspense fallback={null}>
        <Float floatIntensity={0.45} rotationIntensity={0.18} speed={1.4}>
          <GlassJar />
        </Float>
      </Suspense>

      <OrbitIngredient radius={1.6}  speed={0.32} offset={0}   color="#e83a22" size={0.09}  yAmplitude={0.25} />
      <OrbitIngredient radius={1.75} speed={0.26} offset={1.2} color="#f5a623" size={0.075} yAmplitude={0.32} />
      <OrbitIngredient radius={1.5}  speed={0.40} offset={2.4} color="#27a786" size={0.085} yAmplitude={0.22} />
      <OrbitIngredient radius={1.85} speed={0.20} offset={3.6} color="#c6a86b" size={0.07}  yAmplitude={0.38} />
      <OrbitIngredient radius={1.65} speed={0.30} offset={4.8} color="#6aab5e" size={0.08}  yAmplitude={0.28} />
      <OrbitIngredient radius={1.95} speed={0.16} offset={0.6} color="#e8d44d" size={0.06}  yAmplitude={0.3}  />

      <DustParticles />
      <GroundGlow />
    </>
  )
}

// ── Section wrapper ──────────────────────────────────────────
export default function JarScene3D() {
  return (
    <section
      id="jar-3d"
      className="chapter"
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(165deg, #08180e 0%, #0c2118 50%, #091510 100%)',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      {/* Radial bg glow */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: `
          radial-gradient(ellipse 65% 65% at 50% 50%, rgba(15,107,67,0.20) 0%, transparent 68%),
          radial-gradient(ellipse 45% 40% at 82% 18%, rgba(198,168,107,0.09) 0%, transparent 58%)
        `,
        pointerEvents: 'none',
      }} />

      {/* Left text */}
      <motion.div
        initial={{ opacity: 0, x: -44 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'absolute',
          left: 'clamp(28px, 5vw, 80px)',
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 5,
          maxWidth: '280px',
        }}
      >
        <span className="section-label" style={{ color: 'rgba(198,168,107,0.55)', display: 'block', marginBottom: '24px' }}>
          Crafted in every detail
        </span>
        <h2 style={{
          fontFamily: 'var(--font-serif)',
          fontSize: 'clamp(1.9rem, 3.8vw, 3rem)',
          fontWeight: 300,
          color: 'var(--cream)',
          lineHeight: 1.1,
          marginBottom: '20px',
        }}>
          One jar.<br />
          <span style={{ fontStyle: 'italic', color: 'var(--gold)' }}>A thousand memories.</span>
        </h2>
        <p style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '0.85rem',
          fontWeight: 300,
          color: 'rgba(248,245,238,0.45)',
          lineHeight: 1.8,
          marginBottom: '28px',
        }}>
          Move your cursor across the jar to explore.
          Each orbit represents an ingredient waiting to be tasted.
        </p>
        <span className="gold-line" />
      </motion.div>

      {/* Canvas */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 2 }}>
        <Canvas
          camera={{ position: [0, 0.2, 3.6], fov: 44 }}
          shadows
          gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.1 }}
          style={{ background: 'transparent' }}
          dpr={[1, 1.5]}
        >
          <Scene />
        </Canvas>
      </div>

      {/* Right callouts */}
      <motion.div
        initial={{ opacity: 0, x: 44 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.3, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'absolute',
          right: 'clamp(28px, 5vw, 80px)',
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 5,
          textAlign: 'right',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
          {[
            'Glass jar. Real ingredients.',
            'Handcrafted in small batches.',
            'Sealed with care.',
            'No preservatives.',
          ].map((txt, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.5 + i * 0.1 }}
              style={{ display: 'flex', alignItems: 'center', gap: '12px', justifyContent: 'flex-end' }}
            >
              <p style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.76rem',
                fontWeight: 300,
                color: 'rgba(248,245,238,0.42)',
                letterSpacing: '0.04em',
              }}>
                {txt}
              </p>
              <div style={{ width: '20px', height: '1px', background: 'rgba(198,168,107,0.38)', flexShrink: 0 }} />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
