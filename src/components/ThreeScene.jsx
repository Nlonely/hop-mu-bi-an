import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sparkles, ContactShadows, PerformanceMonitor } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';

const DEFAULT_PALETTE = [0xd4a017, 0xf2c200, 0x9a7b00, 0xb8860b];

/* Subtle mouse-driven 3D camera parallax */
function CameraRig({ highMotion }) {
  useFrame((state, delta) => {
    const step = Math.min(delta * 2.4, 0.1);
    const tx = highMotion ? state.pointer.x * 1.15 : 0;
    const ty = 2.6 + (highMotion ? state.pointer.y * 0.45 : 0);
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, tx, step);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, ty, step);
    state.camera.lookAt(0, 0.5, 0);
  });
  return null;
}

/* Layered Vietnamese countryside terraced hills, river & distant mountains */
function TerracedLandscape({ palette, waterHex }) {
  const c0 = palette[0] ?? DEFAULT_PALETTE[0];
  const c1 = palette[1] ?? DEFAULT_PALETTE[1];
  const c2 = palette[2] ?? DEFAULT_PALETTE[2];
  const c3 = palette[3] ?? DEFAULT_PALETTE[3];

  return (
    <group position={[0, -2.5, -2]}>
      {/* Base meadow ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]}>
        <planeGeometry args={[70, 50]} />
        <meshLambertMaterial color={c2} />
      </mesh>

      {/* Terraced rice field steps (left & right rolling hills) */}
      <mesh position={[-7.5, 0.45, -3.5]} scale={[1.8, 0.55, 1.2]}>
        <cylinderGeometry args={[5.5, 6.8, 1.4, 24]} />
        <meshLambertMaterial color={c0} />
      </mesh>
      <mesh position={[-8.2, 1.05, -4.6]} scale={[1.6, 0.5, 1.1]}>
        <cylinderGeometry args={[3.8, 5.0, 1.2, 24]} />
        <meshLambertMaterial color={c1} />
      </mesh>
      <mesh position={[-8.8, 1.65, -5.6]} scale={[1.4, 0.45, 1.0]}>
        <cylinderGeometry args={[2.3, 3.4, 1.0, 20]} />
        <meshLambertMaterial color={c3} />
      </mesh>

      <mesh position={[8.2, 0.5, -3.2]} scale={[1.9, 0.55, 1.25]}>
        <cylinderGeometry args={[5.2, 6.6, 1.4, 24]} />
        <meshLambertMaterial color={c1} />
      </mesh>
      <mesh position={[9.0, 1.15, -4.4]} scale={[1.6, 0.5, 1.1]}>
        <cylinderGeometry args={[3.5, 4.7, 1.2, 22]} />
        <meshLambertMaterial color={c0} />
      </mesh>

      {/* Winding river strip */}
      <mesh rotation={[-Math.PI / 2, 0, 0.22]} position={[0.4, 0.04, -1.5]}>
        <planeGeometry args={[3.2, 28]} />
        <meshStandardMaterial color={waterHex} roughness={0.18} metalness={0.35} transparent opacity={0.86} />
      </mesh>

      {/* Distant misty mountain silhouettes */}
      <mesh position={[-13, 3.2, -16]} rotation={[0, 0.3, 0]}>
        <coneGeometry args={[9, 8.5, 6]} />
        <meshLambertMaterial color={c2} transparent opacity={0.62} />
      </mesh>
      <mesh position={[1.5, 3.8, -18]} rotation={[0, 0.7, 0]}>
        <coneGeometry args={[11, 9.8, 7]} />
        <meshLambertMaterial color={c3} transparent opacity={0.52} />
      </mesh>
      <mesh position={[14, 3.0, -15.5]} rotation={[0, 0.1, 0]}>
        <coneGeometry args={[8.5, 8.2, 6]} />
        <meshLambertMaterial color={c2} transparent opacity={0.6} />
      </mesh>
    </group>
  );
}

/* Spinning countryside wooden windmill */
function CountrysideWindmill({ position = [7.6, -1.1, -4.2], highMotion }) {
  const bladesRef = useRef();
  useFrame((_, delta) => {
    if (bladesRef.current && highMotion) {
      bladesRef.current.rotation.z -= delta * 0.85;
    }
  });

  return (
    <group position={position} rotation={[0, -0.45, 0]}>
      {/* Tower */}
      <mesh position={[0, 1.35, 0]}>
        <cylinderGeometry args={[0.52, 0.88, 2.7, 8]} />
        <meshLambertMaterial color="#f5e6c8" />
      </mesh>
      {/* Conical thatched/terracotta roof */}
      <mesh position={[0, 3.05, 0]}>
        <coneGeometry args={[0.78, 0.9, 8]} />
        <meshLambertMaterial color="#b45309" />
      </mesh>
      {/* Warm window */}
      <mesh position={[0, 1.35, 0.68]}>
        <boxGeometry args={[0.32, 0.42, 0.08]} />
        <meshStandardMaterial color="#fef08a" emissive="#fbbf24" emissiveIntensity={0.85} />
      </mesh>
      {/* Rotating sails */}
      <group ref={bladesRef} position={[0, 2.35, 0.62]}>
        {[0, 1, 2, 3].map((i) => (
          <group key={i} rotation={[0, 0, (i * Math.PI) / 2]}>
            <mesh position={[0, 1.05, 0]}>
              <boxGeometry args={[0.09, 2.0, 0.05]} />
              <meshLambertMaterial color="#78350f" />
            </mesh>
            <mesh position={[0.2, 1.15, 0.02]}>
              <boxGeometry args={[0.36, 1.45, 0.03]} />
              <meshLambertMaterial color="#fffbeb" />
            </mesh>
          </group>
        ))}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.16, 0.16, 0.18, 12]} />
          <meshLambertMaterial color="#78350f" />
        </mesh>
      </group>
    </group>
  );
}

/* Cozy Vietnamese countryside hut with glowing window */
function CountrysideHut({ position = [-6.8, -1.65, -3.4], scale = 1, rotationY = 0.42 }) {
  return (
    <group position={position} scale={scale} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 0.65, 0]}>
        <boxGeometry args={[1.6, 1.15, 1.3]} />
        <meshLambertMaterial color="#fef3c7" />
      </mesh>
      <mesh position={[0, 1.65, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[1.45, 1.05, 4]} />
        <meshLambertMaterial color="#c2410c" />
      </mesh>
      {/* Door & glowing window */}
      <mesh position={[-0.25, 0.42, 0.67]}>
        <boxGeometry args={[0.42, 0.72, 0.05]} />
        <meshLambertMaterial color="#78350f" />
      </mesh>
      <mesh position={[0.38, 0.68, 0.67]}>
        <boxGeometry args={[0.34, 0.34, 0.05]} />
        <meshStandardMaterial color="#fde047" emissive="#f59e0b" emissiveIntensity={0.9} />
      </mesh>
    </group>
  );
}

/* Instanced swaying rice stalks + trees (only 2 GPU draw calls total!) */
function InstancedCountrysideFoliage({ palette, highMotion }) {
  const stalkRef = useRef();
  const treeTopRef = useRef();
  const treeTrunkRef = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const stalks = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 95; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const x = side * (2.6 + Math.random() * 11.5);
      const z = -1.5 - Math.random() * 7.5;
      const y = -2.2 + (Math.abs(x) > 5.5 ? 0.55 : 0.05);
      arr.push({
        x, y, z,
        s: 0.55 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
      });
    }
    return arr;
  }, []);

  const trees = useMemo(() => {
    const coords = [
      [-10.2, -0.4, -5.2, 1.15],
      [-8.5, -0.5, -6.2, 0.95],
      [-5.1, -1.8, -5.5, 0.9],
      [-12.0, -1.0, -2.5, 1.2],
      [5.4, -1.6, -5.2, 0.95],
      [10.8, -0.4, -4.8, 1.1],
      [11.8, -1.2, -2.2, 1.0],
      [9.4, -0.2, -6.6, 1.2],
      [-3.5, -2.1, -7.8, 0.85],
      [3.8, -2.1, -8.2, 0.9],
    ];
    return coords.map(([x, y, z, s]) => ({ x, y, z, s }));
  }, []);

  useEffect(() => {
    if (treeTrunkRef.current && treeTopRef.current) {
      trees.forEach((tr, i) => {
        dummy.position.set(tr.x, tr.y + 0.55 * tr.s, tr.z);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(tr.s, tr.s, tr.s);
        dummy.updateMatrix();
        treeTrunkRef.current.setMatrixAt(i, dummy.matrix);

        dummy.position.set(tr.x, tr.y + 1.55 * tr.s, tr.z);
        dummy.scale.set(tr.s, tr.s * 1.15, tr.s);
        dummy.updateMatrix();
        treeTopRef.current.setMatrixAt(i, dummy.matrix);
      });
      treeTrunkRef.current.instanceMatrix.needsUpdate = true;
      treeTopRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [trees, dummy]);

  useFrame((state) => {
    if (!stalkRef.current) return;
    const t = state.clock.elapsedTime;
    const swayAmt = highMotion ? 0.16 : 0.04;
    for (let i = 0; i < stalks.length; i++) {
      const s = stalks[i];
      dummy.position.set(s.x, s.y, s.z);
      dummy.rotation.set(Math.sin(t * 1.6 + s.phase) * swayAmt, s.phase, Math.cos(t * 1.3 + s.phase) * swayAmt);
      dummy.scale.set(s.s, s.s * 1.35, s.s);
      dummy.updateMatrix();
      stalkRef.current.setMatrixAt(i, dummy.matrix);
    }
    stalkRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      <instancedMesh ref={stalkRef} args={[null, null, stalks.length]}>
        <coneGeometry args={[0.14, 0.85, 5]} />
        <meshLambertMaterial color={palette[1] ?? 0xf2c200} />
      </instancedMesh>
      <instancedMesh ref={treeTrunkRef} args={[null, null, trees.length]}>
        <cylinderGeometry args={[0.14, 0.2, 1.1, 6]} />
        <meshLambertMaterial color="#78350f" />
      </instancedMesh>
      <instancedMesh ref={treeTopRef} args={[null, null, trees.length]}>
        <dodecahedronGeometry args={[0.85, 0]} />
        <meshLambertMaterial color="#15803d" />
      </instancedMesh>
    </group>
  );
}

/* Soft drifting clouds + gliding countryside birds */
function SkyLife({ highMotion, sunHex }) {
  const cloudsRef = useRef();
  const birdsRef = useRef();

  const clouds = useMemo(
    () => [
      { x: -11, y: 6.4, z: -12, s: 1.3, speed: 0.25 },
      { x: -2, y: 7.4, z: -14, s: 1.5, speed: 0.18 },
      { x: 9, y: 6.2, z: -11, s: 1.2, speed: 0.22 },
      { x: 16, y: 7.1, z: -15, s: 1.35, speed: 0.2 },
    ],
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (cloudsRef.current && highMotion) {
      cloudsRef.current.children.forEach((cl, i) => {
        cl.position.x += clouds[i].speed * delta;
        if (cl.position.x > 20) cl.position.x = -20;
      });
    }
    if (birdsRef.current && highMotion) {
      birdsRef.current.position.x = ((t * 1.1 + 14) % 30) - 15;
      birdsRef.current.position.y = 4.6 + Math.sin(t * 1.4) * 0.35;
      birdsRef.current.children.forEach((b, idx) => {
        b.rotation.z = Math.sin(t * 7 + idx) * 0.28;
      });
    }
  });

  return (
    <group>
      {/* Warm sun disc */}
      <mesh position={[-9.5, 6.8, -16]}>
        <sphereGeometry args={[1.65, 20, 20]} />
        <meshBasicMaterial color={sunHex} />
      </mesh>

      {/* Low-poly fluffy clouds */}
      <group ref={cloudsRef}>
        {clouds.map((c, idx) => (
          <group key={idx} position={[c.x, c.y, c.z]} scale={c.s}>
            <mesh position={[0, 0, 0]}>
              <sphereGeometry args={[0.9, 10, 10]} />
              <meshLambertMaterial color="#ffffff" transparent opacity={0.88} />
            </mesh>
            <mesh position={[-0.75, -0.15, 0]}>
              <sphereGeometry args={[0.68, 10, 10]} />
              <meshLambertMaterial color="#fffbeb" transparent opacity={0.85} />
            </mesh>
            <mesh position={[0.8, -0.1, 0]}>
              <sphereGeometry args={[0.72, 10, 10]} />
              <meshLambertMaterial color="#fffbeb" transparent opacity={0.85} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Tiny gliding birds */}
      <group ref={birdsRef} position={[-6, 4.6, -7]}>
        {[
          [0, 0, 0],
          [-0.9, 0.35, -0.4],
          [-1.7, -0.15, -0.8],
        ].map((pos, idx) => (
          <group key={idx} position={pos}>
            <mesh position={[-0.14, 0, 0]} rotation={[0, 0, 0.35]}>
              <boxGeometry args={[0.3, 0.04, 0.08]} />
              <meshBasicMaterial color="#451a03" />
            </mesh>
            <mesh position={[0.14, 0, 0]} rotation={[0, 0, -0.35]}>
              <boxGeometry args={[0.3, 0.04, 0.08]} />
              <meshBasicMaterial color="#451a03" />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

/* Luxury 3D Hero Gold Mystery Box */
function GoldMysteryBox({ pulse }) {
  const group = useRef();
  const ringRef = useRef();
  const outerRingRef = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y = t * 0.28;
      group.current.position.y = pulse.current + Math.sin(t * 1.45) * 0.16;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.22;
      ringRef.current.rotation.x = Math.PI / 2.35 + Math.sin(t * 0.9) * 0.1;
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = -t * 0.16;
      outerRingRef.current.rotation.y = t * 0.12;
    }
  });

  return (
    <group position={[0, 0.25, 3.2]}>
      <group ref={group}>
        {/* Main gold box */}
        <mesh>
          <boxGeometry args={[2.0, 1.9, 2.0]} />
          <meshStandardMaterial color="#fbbf24" metalness={0.68} roughness={0.22} emissive="#d97706" emissiveIntensity={0.35} />
        </mesh>
        {/* Cross ribbons */}
        <mesh>
          <boxGeometry args={[2.06, 1.94, 0.34]} />
          <meshStandardMaterial color="#dc2626" metalness={0.25} roughness={0.35} />
        </mesh>
        <mesh>
          <boxGeometry args={[0.34, 1.94, 2.06]} />
          <meshStandardMaterial color="#dc2626" metalness={0.25} roughness={0.35} />
        </mesh>
        {/* Lid */}
        <mesh position={[0, 1.02, 0]}>
          <boxGeometry args={[2.22, 0.28, 2.22]} />
          <meshStandardMaterial color="#fef3c7" metalness={0.45} roughness={0.25} />
        </mesh>
        {/* Bow loops */}
        <mesh position={[-0.38, 1.42, 0]} rotation={[0, 0, 0.52]}>
          <torusGeometry args={[0.38, 0.1, 10, 22]} />
          <meshStandardMaterial color="#ef4444" metalness={0.3} roughness={0.3} />
        </mesh>
        <mesh position={[0.38, 1.42, 0]} rotation={[0, 0, -0.52]}>
          <torusGeometry args={[0.38, 0.1, 10, 22]} />
          <meshStandardMaterial color="#ef4444" metalness={0.3} roughness={0.3} />
        </mesh>
        <mesh position={[0, 1.26, 0]}>
          <sphereGeometry args={[0.17, 12, 12]} />
          <meshStandardMaterial color="#fbbf24" metalness={0.7} roughness={0.2} />
        </mesh>
        <pointLight intensity={2.2} distance={8} color="#fde68a" />
      </group>

      <mesh ref={ringRef} position={[0, 0.9, 0]}>
        <torusGeometry args={[2.45, 0.035, 10, 64]} />
        <meshBasicMaterial color="#fde68a" transparent opacity={0.72} />
      </mesh>
      <mesh ref={outerRingRef} position={[0, 0.9, 0]} rotation={[Math.PI / 2.05, 0, 0]}>
        <torusGeometry args={[2.95, 0.025, 10, 64]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.32} />
      </mesh>
    </group>
  );
}

export default function ThreeScene({
  theme,
  showHeroBox = true,
  highMotion = true,
  ambientOnly = false,
  onPerfChange,
}) {
  const pulseRef = useRef(0.65);

  const palette = theme?.groundPalette || DEFAULT_PALETTE;
  const waterHex = theme?.waterHex ?? 0x7db8e8;
  const sunHex = theme?.sunHex ?? 0xffd166;
  const fogHex = theme?.fogHex ?? 0xf5c97b;

  const quality = useMemo(() => {
    const low =
      typeof window !== 'undefined' &&
      (window.innerWidth < 768 || (navigator.hardwareConcurrency || 8) <= 4);
    return {
      dpr: low ? [1, 1] : [1, 1.25],
      sparkles: ambientOnly ? 18 : highMotion ? (low ? 28 : 52) : 14,
      bloom: !ambientOnly && highMotion && !low,
    };
  }, [highMotion, ambientOnly]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        camera={{ position: [0, 2.6, 11.5], fov: 48 }}
        dpr={quality.dpr}
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: 'high-performance',
          stencil: false,
          depth: true,
        }}
        style={{ background: 'transparent' }}
        onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      >
        <fog attach="fog" args={[fogHex, 16, 40]} />
        <hemisphereLight intensity={0.88} color="#fff7e6" groundColor="#8a6d45" />
        <directionalLight position={[-9, 14, 9]} intensity={1.2} color="#ffe3b3" />

        <CameraRig highMotion={highMotion && !ambientOnly} />
        <TerracedLandscape palette={palette} waterHex={waterHex} />
        <InstancedCountrysideFoliage palette={palette} highMotion={highMotion} />
        <CountrysideWindmill highMotion={highMotion} />
        <CountrysideHut position={[-6.8, -1.65, -3.4]} scale={1.05} rotationY={0.45} />
        <CountrysideHut position={[4.5, -2.05, -6.2]} scale={0.78} rotationY={-0.35} />
        <SkyLife highMotion={highMotion} sunHex={sunHex} />

        {showHeroBox && !ambientOnly && <GoldMysteryBox pulse={pulseRef} />}

        <Sparkles
          count={quality.sparkles}
          scale={[22, 8, 10]}
          position={[0, 2.2, 0]}
          size={2.2}
          speed={highMotion ? 0.35 : 0.12}
          opacity={0.55}
          color="#fde68a"
        />

        {/* frames={1} bakes shadow once instead of every frame for huge FPS gain */}
        <ContactShadows
          frames={1}
          position={[0, -2.4, 0]}
          opacity={0.32}
          scale={26}
          blur={2.4}
          far={6}
          resolution={128}
          color="#1a0f05"
        />

        <PerformanceMonitor onDecline={onPerfChange} flipflops={2} onIncline={() => {}}>
          {quality.bloom && (
            <EffectComposer multisampling={0}>
              <Bloom intensity={0.55} luminanceThreshold={0.45} luminanceSmoothing={0.85} mipmapBlur />
              <Vignette eskil={false} offset={0.32} darkness={0.38} />
            </EffectComposer>
          )}
        </PerformanceMonitor>
      </Canvas>
    </div>
  );
}
