'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, Sphere, Torus, MeshTransmissionMaterial, Environment, Stars, Text3D, Center } from '@react-three/drei'
import { EffectComposer, Bloom, ChromaticAberration, Vignette, Noise } from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import * as THREE from 'three'

function CoffeeCup() {
  const cupRef     = useRef<THREE.Group>(null)
  const steamRef1  = useRef<THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>>(null)
  const steamRef2  = useRef<THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>>(null)
  const steamRef3  = useRef<THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>>(null)
  const liquidRef  = useRef<THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>>(null)

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (cupRef.current) {
      cupRef.current.rotation.y = Math.sin(t * 0.3) * 0.15
      cupRef.current.position.y = Math.sin(t * 0.5) * 0.08
    }
    // Steam animation
    const steamPaths = [steamRef1, steamRef2, steamRef3]
    steamPaths.forEach((ref, i) => {
      if (ref.current) {
        const phase = t * 1.2 + i * 1.1
        ref.current.position.y = 1.6 + ((phase % 2) * 0.4)
        ref.current.material.opacity = Math.max(0, 0.5 - ((phase % 2) * 0.25))
        ref.current.scale.x = 1 + Math.sin(phase * 0.8) * 0.3
      }
    })
    if (liquidRef.current) {
      liquidRef.current.material.emissiveIntensity = 0.5 + Math.sin(t * 2) * 0.2
    }
  })

  return (
    <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.3}>
      <group ref={cupRef} position={[0, 0, 0]} scale={1.2}>
        {/* Cup body */}
        <mesh castShadow>
          <cylinderGeometry args={[0.7, 0.5, 1.2, 64, 1, true]} />
          <MeshTransmissionMaterial
            backside
            samples={16}
            thickness={0.3}
            roughness={0.05}
            transmissionSampler
            chromaticAberration={0.06}
            anisotropicBlur={0.1}
            distortion={0.1}
            distortionScale={0.3}
            temporalDistortion={0.05}
            color="#1a1a1a"
          />
        </mesh>

        {/* Cup rim */}
        <mesh position={[0, 0.6, 0]}>
          <torusGeometry args={[0.7, 0.04, 32, 64]} />
          <meshStandardMaterial color="#2a2a2a" metalness={0.8} roughness={0.2} />
        </mesh>

        {/* Cup bottom */}
        <mesh position={[0, -0.6, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.5, 64]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.6} roughness={0.3} />
        </mesh>

        {/* Coffee liquid */}
        <mesh ref={liquidRef} position={[0, 0.4, 0]} rotation={[0, 0, 0]}>
          <cylinderGeometry args={[0.65, 0.65, 0.05, 64]} />
          <meshStandardMaterial
            color="#3D1F0A"
            emissive="#3D1F0A"
            emissiveIntensity={0.5}
            roughness={0.1}
            metalness={0.1}
          />
        </mesh>

        {/* Handle */}
        <mesh position={[0.85, 0, 0]} rotation={[0, 0, 0]}>
          <torusGeometry args={[0.28, 0.04, 16, 64, Math.PI]} />
          <meshStandardMaterial color="#2a2a2a" metalness={0.8} roughness={0.2} />
        </mesh>

        {/* Steam wisps */}
        {[[-0.15, 0], [0, 0], [0.15, 0]].map(([x, _], i) => (
          <mesh
            key={i}
            ref={i === 0 ? steamRef1 : i === 1 ? steamRef2 : steamRef3}
            position={[x, 1.6, 0]}
          >
            <sphereGeometry args={[0.06, 16, 16]} />
            <meshStandardMaterial
              color="#d4cfc8"
              transparent
              opacity={0.4}
              roughness={1}
            />
          </mesh>
        ))}

        {/* Saucer */}
        <mesh position={[0, -0.72, 0]}>
          <cylinderGeometry args={[1.0, 0.9, 0.08, 64]} />
          <meshStandardMaterial color="#1e1e1e" metalness={0.9} roughness={0.1} />
        </mesh>

        {/* Latte art ring */}
        <mesh position={[0, 0.43, 0]}>
          <torusGeometry args={[0.35, 0.02, 8, 64]} />
          <meshStandardMaterial color="#c8956c" emissive="#c8956c" emissiveIntensity={0.3} />
        </mesh>
      </group>
    </Float>
  )
}

function FloatingOrbs() {
  const orbsData = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => ({
      pos: [
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 6,
        (Math.random() - 0.5) * 8 - 3,
      ] as [number, number, number],
      scale: 0.03 + Math.random() * 0.1,
      speed: 0.2 + Math.random() * 0.6,
      color: ['#FF4D4D', '#FFB7C5', '#D4A843', '#8FBC8F'][Math.floor(Math.random() * 4)],
    }))
  }, [])

  const meshRefs = useRef<(THREE.Mesh | null)[]>([])

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    meshRefs.current.forEach((mesh, i) => {
      if (mesh) {
        mesh.position.y = orbsData[i].pos[1] + Math.sin(t * orbsData[i].speed + i) * 0.5
        mesh.position.x = orbsData[i].pos[0] + Math.cos(t * orbsData[i].speed * 0.5 + i) * 0.3
        mesh.rotation.z = t * orbsData[i].speed
      }
    })
  })

  return (
    <>
      {orbsData.map((orb, i) => (
        <mesh
          key={i}
          ref={el => { meshRefs.current[i] = el }}
          position={orb.pos}
          scale={orb.scale}
        >
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color={orb.color}
            emissive={orb.color}
            emissiveIntensity={0.8}
            wireframe
          />
        </mesh>
      ))}
    </>
  )
}

function CherryBlossomParticles() {
  const count = 200
  const meshRef = useRef<THREE.Points>(null)

  const { positions, velocities } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const vel = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 20
      pos[i * 3 + 1] = (Math.random() - 0.5) * 12
      pos[i * 3 + 2] = (Math.random() - 0.5) * 12 - 2
      vel[i * 3]     = (Math.random() - 0.5) * 0.005
      vel[i * 3 + 1] = -(0.002 + Math.random() * 0.004)
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.003
    }
    return { positions: pos, velocities: vel }
  }, [])

  useFrame(() => {
    if (!meshRef.current) return
    const pos = meshRef.current.geometry.attributes.position.array as Float32Array
    for (let i = 0; i < count; i++) {
      pos[i * 3]     += velocities[i * 3]
      pos[i * 3 + 1] += velocities[i * 3 + 1]
      pos[i * 3 + 2] += velocities[i * 3 + 2]
      if (pos[i * 3 + 1] < -6) {
        pos[i * 3 + 1] = 6
        pos[i * 3]     = (Math.random() - 0.5) * 20
      }
    }
    meshRef.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#FFB7C5"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  )
}

function GridPlane() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.5, 0]}>
      <planeGeometry args={[40, 40, 40, 40]} />
      <meshStandardMaterial
        color="#07070C"
        wireframe
        transparent
        opacity={0.15}
        emissive="#FF4D4D"
        emissiveIntensity={0.05}
      />
    </mesh>
  )
}

function CameraRig() {
  const { camera } = useThree()
  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    camera.position.x += (state.pointer.x * 0.5 - camera.position.x) * 0.05
    camera.position.y += (state.pointer.y * 0.3 - camera.position.y) * 0.05
    camera.lookAt(0, 0, 0)
  })
  return null
}

export default function HeroScene() {
  return (
    <div className="w-full h-full absolute inset-0">
      <Canvas
        camera={{ position: [0, 0.5, 4.5], fov: 50 }}
        gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={0.2} />
        <pointLight position={[2, 3, 2]} intensity={4} color="#FF4D4D" />
        <pointLight position={[-3, -1, 1]} intensity={2} color="#FFB7C5" />
        <pointLight position={[0, -2, 3]} intensity={1.5} color="#D4A843" />

        <Stars radius={30} depth={10} count={1000} factor={2} fade speed={0.3} />
        <CherryBlossomParticles />
        <FloatingOrbs />
        <GridPlane />
        <CoffeeCup />
        <CameraRig />

        <EffectComposer>
          <Bloom
            intensity={0.8}
            luminanceThreshold={0.3}
            luminanceSmoothing={0.9}
            blendFunction={BlendFunction.ADD}
          />
          <ChromaticAberration
            offset={new THREE.Vector2(0.0008, 0.0008) as any}
            blendFunction={BlendFunction.NORMAL}
            radialModulation={false}
            modulationOffset={0}
          />
          <Vignette eskil={false} offset={0.3} darkness={0.7} />
          <Noise opacity={0.03} blendFunction={BlendFunction.OVERLAY} />
        </EffectComposer>
      </Canvas>
    </div>
  )
}
