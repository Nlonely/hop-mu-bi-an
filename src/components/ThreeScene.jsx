import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sparkles, ContactShadows, PerformanceMonitor } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette, ChromaticAberration } from '@react-three/postprocessing';
import * as THREE from 'three';
import { BlendFunction } from 'postprocessing';

function GoldMysteryBox({ pulse }) {
  const group = useRef();
  const ringRef = useRef();

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.elapsedTime * 0.18;
      group.current.position.y = pulse.current + Math.sin(state.clock.elapsedTime * 1.2) * 0.14;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = state.clock.elapsedTime * 0.15;
      ringRef.current.rotation.x = Math.PI / 2.4 + Math.sin(state.clock.elapsedTime * 0.8) * 0.08;
    }
  });

  return (
    <group position={[0, 0.4, 3.5]}>
      <group ref={group}>
        <mesh>
          <boxGeometry args={[2.1, 2, 2.1]} />
          <meshStandardMaterial color="#fbbf24" metalness={0.7} roughness={0.2} emissive="#f59e0b" emissiveIntensity={0.5} />
        </mesh>
        <mesh position={[0, 1.06, 0]}>
          <boxGeometry args={[2.3, 0.26, 2.3]} />
          <meshStandardMaterial color="#fef3c7" metalness={0.5} roughness={0.26} />
        </mesh>
        <mesh position={[-0.38, 1.46, 0]} rotation={[0, 0, 0.5]}>
          <torusGeometry args={[0.42, 0.11, 10, 24]} />
          <meshStandardMaterial color="#f59e0b" metalness={0.6} roughness={0.25} />
        </mesh>
        <mesh position={[0.38, 1.46, 0]} rotation={[0, 0, -0.5]}>
          <torusGeometry args={[0.42, 0.11, 10, 24]} />
          <meshStandardMaterial color="#f59e0b" metalness={0.6} roughness={0.25} />
        </mesh>
        <mesh position={[0, 1.28, 0]}>
          <sphereGeometry args={[0.18, 12, 12]} />
          <meshStandardMaterial color="#f59e0b" metalness={0.6} roughness={0.25} />
        </mesh>
        <pointLight intensity={2.5} distance={8} color="#fbbf24" />
      </group>

      <mesh ref={ringRef} position={[0, 1.1, 0]}>
        <torusGeometry args={[2.6, 0.035, 12, 72]} />
        <meshBasicMaterial color="#ffd98a" transparent opacity={0.65} />
      </mesh>
      <mesh position={[0, 1.1, 0]} rotation={[Math.PI / 2.1, 0, 0]}>
        <torusGeometry args={[3.1, 0.03, 12, 72]} />
        <meshBasicMaterial color="#fff" transparent opacity={0.3} />
      </mesh>
    </group>
  );
}

function SwirlParticles({ count = 60 }) {
  const ref = useRef();
  const { positions, speeds } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 2.2 + Math.random() * 2.4;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 3.5;
      positions[i * 3 + 2] = Math.sin(angle) * radius;
      speeds[i] = 0.4 + Math.random() * 0.6;
    }
    return { positions, speeds };
  }, [count]);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    const attr = ref.current.geometry.attributes.position;
    for (let i = 0; i < count; i++) {
      const angle = t * speeds[i] * 0.35 + i * 0.35;
      const radius = 2.2 + (i % 4) * 0.6;
      attr.setXYZ(i,
        Math.cos(angle) * radius,
        Math.sin(t * 0.8 + i) * 0.8,
        Math.sin(angle) * radius
      );
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={ref} position={[0, 1.1, 3.5]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.07} color="#ffe9a8" transparent opacity={0.9} sizeAttenuation depthWrite={false} />
    </points>
  );
}

function MinecraftCharacter({ position, scale = 0.7, skin = '#e8c39e', shirt = '#22c55e', pants = '#3b82f6', speed = 0.6, walkRange = 6, phase = 0 }) {
  const group = useRef();
  const legL = useRef();
  const legR = useRef();
  const armL = useRef();
  const armR = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime + phase;
    if (!group.current) return;
    group.current.position.x = position[0] + Math.sin(t * speed) * walkRange * 0.5;
    group.current.position.z = position[2] + Math.cos(t * speed * 0.6) * walkRange * 0.35;
    group.current.rotation.y = Math.cos(t * speed) * 0.5;
    const swing = Math.sin(t * speed * 8) * 0.7;
    if (legL.current) legL.current.rotation.x = swing;
    if (legR.current) legR.current.rotation.x = -swing;
    if (armL.current) armL.current.rotation.x = -swing * 0.85;
    if (armR.current) armR.current.rotation.x = swing * 0.85;
  });

  const box = (size, color, y, x = 0, z = 0) => (
    <mesh position={[x, y, z]}>
      <boxGeometry args={[size, size, size]} />
      <meshLambertMaterial color={color} />
    </mesh>
  );

  return (
    <group>
      <group ref={group} position={position} scale={scale}>
        <group ref={legL} position={[-0.22, 0.6, 0]}>{box(0.42, pants, 0)}</group>
        <group ref={legR} position={[0.22, 0.6, 0]}>{box(0.42, pants, 0)}</group>
        <mesh position={[0, 1.35, 0]}>{box(0.9, shirt, 0)}</mesh>
        <group ref={armL} position={[-0.65, 1.5, 0]}>{box(0.34, skin, 0)}</group>
        <group ref={armR} position={[0.65, 1.5, 0]}>{box(0.34, skin, 0)}</group>
        <mesh position={[0, 2.15, 0]}>{box(0.7, skin, 0)}</mesh>
        <mesh position={[0, 2.45, -0.32]}>{box(0.12, '#000000', 0)}</mesh>
        <mesh position={[0, 2.35, -0.34]}>{box(0.1, '#000000', 0)}</mesh>
        <mesh position={[-0.12, 2.5, -0.34]}>{box(0.08, '#000000', 0)}</mesh>
        <mesh position={[0.12, 2.5, -0.34]}>{box(0.08, '#000000', 0)}</mesh>
        <mesh position={[0, 2.18, -0.32]}>{box(0.16, '#a67c52', 0)}</mesh>
      </group>
      <mesh position={[position[0], -2.2, position[2]]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.7 * scale, 16]} />
        <meshBasicMaterial color="#1a0f05" transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

function FloatingOrbs({ count = 22 }) {
  const ref = useRef();
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 4 + Math.random() * 7;
      arr[i * 3] = Math.cos(angle) * radius;
      arr[i * 3 + 1] = -1 + Math.random() * 7;
      arr[i * 3 + 2] = -2 + Math.random() * 6;
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y += 0.0016;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.14} color="#ffd98a" transparent opacity={0.6} sizeAttenuation depthWrite={false} />
    </points>
  );
}

export default function ThreeScene({ showHeroBox = true, highMotion = true, onPerfChange }) {
  const pulseRef = useRef(0.9);

  const quality = useMemo(() => {
    const low = typeof window !== 'undefined' && (window.innerWidth < 768 || (navigator.hardwareConcurrency || 8) <= 4);
    return {
      dpr: low ? [1, 1] : [1, 1.5],
      orbs: highMotion ? (low ? 8 : 16) : 4,
      sparkles: highMotion ? (low ? 50 : 90) : 20,
      swirl: highMotion ? (low ? 20 : 40) : 0,
      chrome: false,
      vignette: !low,
    };
  }, [highMotion]);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 2.5, 11], fov: 50 }}
        dpr={quality.dpr}
        gl={{ antialias: false, alpha: true, powerPreference: 'high-performance', stencil: false, depth: true }}
        style={{ background: 'transparent' }}
        onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      >
        <hemisphereLight intensity={0.7} color="#fff1d6" groundColor="#8a6d45" />
        <directionalLight position={[-8, 14, 8]} intensity={1.1} color="#ffd9a0" />
        <MinecraftCharacter position={[-5, -2.1, 2]} skin="#e8c39e" shirt="#22c55e" pants="#3b82f6" speed={0.5} walkRange={7} />
        <MinecraftCharacter position={[4, -2.1, -1]} skin="#e8b48a" shirt="#f59e0b" pants="#8b5cf6" speed={0.7} walkRange={8} />
        <MinecraftCharacter position={[-8, -2.1, -3]} scale={0.45} skin="#f0c8a0" shirt="#ef4444" pants="#3b82f6" speed={0.9} walkRange={9} phase={1} />
        <MinecraftCharacter position={[9, -2.1, -2]} scale={0.4} skin="#d9a066" shirt="#8b5cf6" pants="#22c55e" speed={1.1} walkRange={7} phase={2} />
        <MinecraftCharacter position={[0, -2.1, 4]} scale={0.35} skin="#e8c39e" shirt="#f59e0b" pants="#64748b" speed={1.3} walkRange={6} phase={3} />
        <MinecraftCharacter position={[-12, -2.1, -5]} scale={0.5} skin="#c98d5e" shirt="#0ea5e9" pants="#ef4444" speed={0.8} walkRange={10} phase={4} />
        <MinecraftCharacter position={[6, -2.1, -6]} scale={0.38} skin="#e8b48a" shirt="#22c55e" pants="#f59e0b" speed={1.2} walkRange={5} phase={5} />
        {showHeroBox && (
          <>
            <GoldMysteryBox pulse={pulseRef} />
            {quality.swirl > 0 && <SwirlParticles count={quality.swirl} />}
          </>
        )}
        <FloatingOrbs count={quality.orbs} />
        <Sparkles count={quality.sparkles} scale={[22, 9, 10]} position={[0, 2.5, 0]} size={2} speed={0.35} opacity={0.5} color="#ffd700" />
        <ContactShadows position={[0, -2.2, 0]} opacity={0.45} scale={28} blur={2.6} far={5} resolution={256} color="#1a0f05" />

        <PerformanceMonitor onDecline={onPerfChange} flipflops={2} onIncline={() => {}}>
          <EffectComposer multisampling={quality.chrome ? 4 : 0}>
            <Bloom intensity={0.8} luminanceThreshold={0.25} luminanceSmoothing={0.9} mipmapBlur />
            {quality.chrome && (
              <ChromaticAberration offset={[0.0006, 0.0006]} radialModulation blendFunction={BlendFunction.NORMAL} />
            )}
            {quality.vignette && <Vignette eskil={false} offset={0.28} darkness={0.55} />}
          </EffectComposer>
        </PerformanceMonitor>
      </Canvas>
    </div>
  );
}
