import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sparkles, ContactShadows, PerformanceMonitor } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';

const DEFAULT_PALETTE = [0xd4a017, 0xf2c200, 0x9a7b00, 0xb8860b];

/* Smooth pointer-driven 3D camera parallax */
function CameraRig({ highMotion }) {
  useFrame((state, delta) => {
    const step = Math.min(delta * 2.2, 0.08);
    const tx = highMotion ? state.pointer.x * 1.25 : 0;
    const ty = 2.75 + (highMotion ? state.pointer.y * 0.45 : 0);
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, tx, step);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, ty, step);
    state.camera.lookAt(0, 0.55, -1);
  });
  return null;
}

/* Detailed Vietnamese terraced rice hills, winding river & distant mountain range */
function TerracedLandscape({ palette, waterHex }) {
  const c0 = palette[0] ?? DEFAULT_PALETTE[0];
  const c1 = palette[1] ?? DEFAULT_PALETTE[1];
  const c2 = palette[2] ?? DEFAULT_PALETTE[2];
  const c3 = palette[3] ?? DEFAULT_PALETTE[3];

  return (
    <group position={[0, -2.55, -2]}>
      {/* Base meadow ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]}>
        <planeGeometry args={[76, 56]} />
        <meshLambertMaterial color={c2} />
      </mesh>

      {/* Left terraced rice field tiers */}
      <mesh position={[-7.6, 0.42, -3.4]} scale={[1.85, 0.52, 1.22]}>
        <cylinderGeometry args={[5.6, 6.9, 1.4, 24]} />
        <meshLambertMaterial color={c0} />
      </mesh>
      <mesh position={[-8.3, 1.04, -4.5]} scale={[1.6, 0.48, 1.12]}>
        <cylinderGeometry args={[3.9, 5.1, 1.2, 24]} />
        <meshLambertMaterial color={c1} />
      </mesh>
      <mesh position={[-8.9, 1.62, -5.6]} scale={[1.38, 0.44, 1.0]}>
        <cylinderGeometry args={[2.4, 3.5, 1.0, 20]} />
        <meshLambertMaterial color={c3} />
      </mesh>

      {/* Right terraced rice field tiers */}
      <mesh position={[8.3, 0.48, -3.1]} scale={[1.9, 0.54, 1.25]}>
        <cylinderGeometry args={[5.3, 6.7, 1.4, 24]} />
        <meshLambertMaterial color={c1} />
      </mesh>
      <mesh position={[9.1, 1.12, -4.4]} scale={[1.6, 0.48, 1.1]}>
        <cylinderGeometry args={[3.6, 4.8, 1.2, 22]} />
        <meshLambertMaterial color={c0} />
      </mesh>
      <mesh position={[9.8, 1.72, -5.7]} scale={[1.3, 0.42, 0.96]}>
        <cylinderGeometry args={[2.1, 3.1, 0.95, 18]} />
        <meshLambertMaterial color={c3} />
      </mesh>

      {/* Winding river + sandy banks */}
      <mesh rotation={[-Math.PI / 2, 0, 0.2]} position={[0.35, 0.02, -1.6]}>
        <planeGeometry args={[4.1, 30]} />
        <meshLambertMaterial color="#d6b47c" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0.2]} position={[0.35, 0.06, -1.6]}>
        <planeGeometry args={[3.2, 30]} />
        <meshStandardMaterial color={waterHex} roughness={0.14} metalness={0.4} transparent opacity={0.9} />
      </mesh>

      {/* Distant layered mountain silhouettes */}
      <mesh position={[-14.5, 3.3, -17]} rotation={[0, 0.35, 0]}>
        <coneGeometry args={[9.5, 8.8, 6]} />
        <meshLambertMaterial color={c2} transparent opacity={0.58} />
      </mesh>
      <mesh position={[-3.5, 2.9, -19.5]} rotation={[0, 0.9, 0]}>
        <coneGeometry args={[8.5, 7.6, 6]} />
        <meshLambertMaterial color={c0} transparent opacity={0.45} />
      </mesh>
      <mesh position={[3.2, 4.0, -18.5]} rotation={[0, 0.65, 0]}>
        <coneGeometry args={[11.2, 10.2, 7]} />
        <meshLambertMaterial color={c3} transparent opacity={0.5} />
      </mesh>
      <mesh position={[14.8, 3.2, -16]} rotation={[0, 0.15, 0]}>
        <coneGeometry args={[9.0, 8.4, 6]} />
        <meshLambertMaterial color={c2} transparent opacity={0.56} />
      </mesh>
    </group>
  );
}

/* Arched wooden bridge across the countryside river */
function CountrysideBridge({ position = [0.65, -2.42, -5.2] }) {
  return (
    <group position={position} rotation={[0, 0.2, 0]}>
      {/* Arched deck planks */}
      <mesh position={[0, 0.45, 0]} rotation={[0, 0, 0]}>
        <boxGeometry args={[4.2, 0.14, 1.15]} />
        <meshLambertMaterial color="#92400e" />
      </mesh>
      <mesh position={[-1.7, 0.22, 0]} rotation={[0, 0, 0.28]}>
        <boxGeometry args={[1.35, 0.12, 1.1]} />
        <meshLambertMaterial color="#78350f" />
      </mesh>
      <mesh position={[1.7, 0.22, 0]} rotation={[0, 0, -0.28]}>
        <boxGeometry args={[1.35, 0.12, 1.1]} />
        <meshLambertMaterial color="#78350f" />
      </mesh>
      {/* Railings & posts */}
      {[-1.5, 0, 1.5].map((x) => (
        <group key={x}>
          <mesh position={[x, 0.72, 0.5]}>
            <boxGeometry args={[0.1, 0.55, 0.1]} />
            <meshLambertMaterial color="#78350f" />
          </mesh>
          <mesh position={[x, 0.72, -0.5]}>
            <boxGeometry args={[0.1, 0.55, 0.1]} />
            <meshLambertMaterial color="#78350f" />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 0.95, 0.5]}>
        <boxGeometry args={[3.4, 0.08, 0.08]} />
        <meshLambertMaterial color="#b45309" />
      </mesh>
      <mesh position={[0, 0.95, -0.5]}>
        <boxGeometry args={[3.4, 0.08, 0.08]} />
        <meshLambertMaterial color="#b45309" />
      </mesh>
    </group>
  );
}

/* Gently bobbing wooden sampan boat on the river */
function WoodenBoat({ highMotion }) {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    if (highMotion) {
      ref.current.position.z = -1.2 + Math.sin(t * 0.28) * 1.9;
      ref.current.position.y = -2.42 + Math.sin(t * 2.1) * 0.04;
      ref.current.rotation.z = Math.sin(t * 1.7) * 0.05;
    }
  });

  return (
    <group ref={ref} position={[0.15, -2.42, -1.2]} rotation={[0, 0.2, 0]}>
      {/* Hull */}
      <mesh>
        <boxGeometry args={[0.72, 0.22, 1.85]} />
        <meshLambertMaterial color="#78350f" />
      </mesh>
      {/* Curved bamboo canopy */}
      <mesh position={[0, 0.24, -0.1]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.36, 0.36, 0.85, 8, 1, false, 0, Math.PI]} />
        <meshLambertMaterial color="#d97706" />
      </mesh>
      {/* Warm bow lantern */}
      <mesh position={[0, 0.22, 0.78]}>
        <sphereGeometry args={[0.09, 8, 8]} />
        <meshStandardMaterial color="#fef08a" emissive="#fbbf24" emissiveIntensity={1.4} />
      </mesh>
    </group>
  );
}

/* Spinning countryside wooden windmill with stone base & lattice blades */
function CountrysideWindmill({ position = [7.6, -1.15, -4.1], highMotion }) {
  const bladesRef = useRef();
  useFrame((_, delta) => {
    if (bladesRef.current && highMotion) {
      bladesRef.current.rotation.z -= delta * 0.85;
    }
  });

  return (
    <group position={position} rotation={[0, -0.48, 0]}>
      {/* Stone foundation */}
      <mesh position={[0, 0.25, 0]}>
        <cylinderGeometry args={[0.96, 1.12, 0.55, 10]} />
        <meshLambertMaterial color="#94a3b8" />
      </mesh>
      {/* Tapered plaster tower */}
      <mesh position={[0, 1.55, 0]}>
        <cylinderGeometry args={[0.52, 0.9, 2.4, 10]} />
        <meshLambertMaterial color="#fef3c7" />
      </mesh>
      {/* Wooden balcony ring */}
      <mesh position={[0, 1.95, 0]}>
        <cylinderGeometry args={[0.82, 0.82, 0.12, 10]} />
        <meshLambertMaterial color="#92400e" />
      </mesh>
      {/* Conical roof */}
      <mesh position={[0, 3.12, 0]}>
        <coneGeometry args={[0.82, 0.95, 10]} />
        <meshLambertMaterial color="#b45309" />
      </mesh>
      {/* Glowing window */}
      <mesh position={[0, 1.35, 0.72]}>
        <boxGeometry args={[0.32, 0.42, 0.08]} />
        <meshStandardMaterial color="#fef08a" emissive="#fbbf24" emissiveIntensity={0.95} />
      </mesh>
      {/* Rotating sails */}
      <group ref={bladesRef} position={[0, 2.48, 0.64]}>
        {[0, 1, 2, 3].map((i) => (
          <group key={i} rotation={[0, 0, (i * Math.PI) / 2]}>
            <mesh position={[0, 1.08, 0]}>
              <boxGeometry args={[0.09, 2.05, 0.05]} />
              <meshLambertMaterial color="#78350f" />
            </mesh>
            <mesh position={[0.22, 1.18, 0.02]}>
              <boxGeometry args={[0.4, 1.48, 0.03]} />
              <meshLambertMaterial color="#fffbeb" />
            </mesh>
          </group>
        ))}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.17, 0.17, 0.2, 12]} />
          <meshLambertMaterial color="#78350f" />
        </mesh>
      </group>
    </group>
  );
}

/* Cozy Vietnamese countryside hut with glowing lantern, haystack & gentle chimney smoke */
function CountrysideHut({ position = [-6.8, -1.65, -3.4], scale = 1, rotationY = 0.42, withHaystack = true, highMotion }) {
  const smokeRef = useRef();
  useFrame((state) => {
    if (!smokeRef.current || !highMotion) return;
    const t = state.clock.elapsedTime;
    smokeRef.current.children.forEach((p, idx) => {
      const cycle = (t * 0.45 + idx * 0.33) % 1;
      p.position.y = 2.25 + cycle * 1.4;
      p.position.x = 0.45 + Math.sin(t + idx) * 0.14 + cycle * 0.25;
      const sc = 0.12 + cycle * 0.24;
      p.scale.setScalar(sc);
      p.material.opacity = (1 - cycle) * 0.42;
    });
  });

  return (
    <group position={position} scale={scale} rotation={[0, rotationY, 0]}>
      {/* Raised foundation */}
      <mesh position={[0, 0.08, 0]}>
        <boxGeometry args={[1.82, 0.18, 1.52]} />
        <meshLambertMaterial color="#78350f" />
      </mesh>
      {/* Cream walls */}
      <mesh position={[0, 0.72, 0]}>
        <boxGeometry args={[1.6, 1.15, 1.3]} />
        <meshLambertMaterial color="#fef3c7" />
      </mesh>
      {/* Terracotta hip roof */}
      <mesh position={[0, 1.72, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[1.55, 1.05, 4]} />
        <meshLambertMaterial color="#c2410c" />
      </mesh>
      {/* Chimney */}
      <mesh position={[0.45, 1.98, -0.25]}>
        <boxGeometry args={[0.24, 0.55, 0.24]} />
        <meshLambertMaterial color="#9a3412" />
      </mesh>
      {/* Rising chimney smoke */}
      <group ref={smokeRef}>
        {[0, 1, 2].map((i) => (
          <mesh key={i} position={[0.45, 2.3 + i * 0.4, -0.25]}>
            <sphereGeometry args={[0.5, 8, 8]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.3} />
          </mesh>
        ))}
      </group>
      {/* Wooden door & glowing window */}
      <mesh position={[-0.28, 0.48, 0.67]}>
        <boxGeometry args={[0.42, 0.72, 0.05]} />
        <meshLambertMaterial color="#78350f" />
      </mesh>
      <mesh position={[0.38, 0.74, 0.67]}>
        <boxGeometry args={[0.36, 0.34, 0.05]} />
        <meshStandardMaterial color="#fde047" emissive="#f59e0b" emissiveIntensity={1.0} />
      </mesh>
      {/* Porch lantern */}
      <mesh position={[-0.62, 1.1, 0.75]}>
        <sphereGeometry args={[0.1, 8, 8]} />
        <meshStandardMaterial color="#fef08a" emissive="#f59e0b" emissiveIntensity={1.3} />
      </mesh>
      {/* Golden haystack (cây rơm) */}
      {withHaystack && (
        <group position={[1.45, 0.42, -0.2]}>
          <mesh>
            <cylinderGeometry args={[0.42, 0.55, 0.75, 10]} />
            <meshLambertMaterial color="#eab308" />
          </mesh>
          <mesh position={[0, 0.56, 0]}>
            <coneGeometry args={[0.46, 0.52, 10]} />
            <meshLambertMaterial color="#facc15" />
          </mesh>
        </group>
      )}
    </group>
  );
}

/* Instanced swaying rice stalks, trees & sunlit wildflowers (4 draw calls total!) */
function InstancedCountrysideFoliage({ palette, highMotion }) {
  const stalkRef = useRef();
  const treeTopRef = useRef();
  const treeTrunkRef = useRef();
  const flowerRef = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const stalks = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 120; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const x = side * (2.5 + Math.random() * 12.0);
      const z = -1.2 - Math.random() * 8.2;
      const y = -2.25 + (Math.abs(x) > 5.6 ? 0.56 : 0.04);
      arr.push({ x, y, z, s: 0.52 + Math.random() * 0.58, phase: Math.random() * Math.PI * 2 });
    }
    return arr;
  }, []);

  const trees = useMemo(
    () => [
      [-10.4, -0.35, -5.2, 1.2],
      [-8.7, -0.45, -6.3, 1.0],
      [-5.2, -1.8, -5.6, 0.92],
      [-12.2, -0.95, -2.4, 1.25],
      [5.3, -1.6, -5.3, 0.95],
      [10.9, -0.35, -4.8, 1.15],
      [12.0, -1.15, -2.1, 1.05],
      [9.5, -0.15, -6.7, 1.22],
      [-3.6, -2.1, -7.8, 0.88],
      [3.9, -2.1, -8.3, 0.92],
      [-6.2, -1.5, -8.0, 1.0],
      [6.8, -1.3, -7.6, 1.05],
    ].map(([x, y, z, s]) => ({ x, y, z, s })),
    []
  );

  const flowers = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 45; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const x = side * (2.6 + Math.random() * 7.5);
      const z = 0.2 - Math.random() * 4.5;
      arr.push({ x, y: -2.35, z, s: 0.08 + Math.random() * 0.07 });
    }
    return arr;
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
        dummy.scale.set(tr.s, tr.s * 1.18, tr.s);
        dummy.updateMatrix();
        treeTopRef.current.setMatrixAt(i, dummy.matrix);
      });
      treeTrunkRef.current.instanceMatrix.needsUpdate = true;
      treeTopRef.current.instanceMatrix.needsUpdate = true;
    }
    if (flowerRef.current) {
      flowers.forEach((fl, i) => {
        dummy.position.set(fl.x, fl.y, fl.z);
        dummy.rotation.set(0, i, 0);
        dummy.scale.setScalar(fl.s);
        dummy.updateMatrix();
        flowerRef.current.setMatrixAt(i, dummy.matrix);
      });
      flowerRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [trees, flowers, dummy]);

  useFrame((state) => {
    if (!stalkRef.current) return;
    const t = state.clock.elapsedTime;
    const swayAmt = highMotion ? 0.17 : 0.04;
    for (let i = 0; i < stalks.length; i++) {
      const s = stalks[i];
      dummy.position.set(s.x, s.y, s.z);
      dummy.rotation.set(Math.sin(t * 1.65 + s.phase) * swayAmt, s.phase, Math.cos(t * 1.35 + s.phase) * swayAmt);
      dummy.scale.set(s.s, s.s * 1.38, s.s);
      dummy.updateMatrix();
      stalkRef.current.setMatrixAt(i, dummy.matrix);
    }
    stalkRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      <instancedMesh ref={stalkRef} args={[null, null, stalks.length]}>
        <coneGeometry args={[0.14, 0.88, 5]} />
        <meshLambertMaterial color={palette[1] ?? 0xf2c200} />
      </instancedMesh>
      <instancedMesh ref={treeTrunkRef} args={[null, null, trees.length]}>
        <cylinderGeometry args={[0.13, 0.2, 1.12, 6]} />
        <meshLambertMaterial color="#78350f" />
      </instancedMesh>
      <instancedMesh ref={treeTopRef} args={[null, null, trees.length]}>
        <dodecahedronGeometry args={[0.88, 0]} />
        <meshLambertMaterial color="#15803d" />
      </instancedMesh>
      <instancedMesh ref={flowerRef} args={[null, null, flowers.length]}>
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial color="#fef08a" />
      </instancedMesh>
    </group>
  );
}

/* Soft drifting clouds, sun halo & gliding countryside birds */
function SkyLife({ highMotion, sunHex }) {
  const cloudsRef = useRef();
  const birdsRef = useRef();

  const clouds = useMemo(
    () => [
      { x: -12, y: 6.5, z: -12, s: 1.35, speed: 0.24 },
      { x: -2.5, y: 7.5, z: -14.5, s: 1.55, speed: 0.17 },
      { x: 8.5, y: 6.3, z: -11.5, s: 1.25, speed: 0.22 },
      { x: 16.5, y: 7.2, z: -15, s: 1.4, speed: 0.19 },
    ],
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (cloudsRef.current && highMotion) {
      cloudsRef.current.children.forEach((cl, i) => {
        cl.position.x += clouds[i].speed * delta;
        if (cl.position.x > 21) cl.position.x = -21;
      });
    }
    if (birdsRef.current && highMotion) {
      birdsRef.current.position.x = ((t * 1.15 + 15) % 32) - 16;
      birdsRef.current.position.y = 4.75 + Math.sin(t * 1.4) * 0.35;
      birdsRef.current.children.forEach((b, idx) => {
        b.rotation.z = Math.sin(t * 7.2 + idx) * 0.3;
      });
    }
  });

  return (
    <group>
      {/* Sun disc + soft outer glow */}
      <group position={[-9.5, 6.8, -16]}>
        <mesh>
          <sphereGeometry args={[1.65, 20, 20]} />
          <meshBasicMaterial color={sunHex} />
        </mesh>
        <mesh>
          <sphereGeometry args={[2.35, 16, 16]} />
          <meshBasicMaterial color={sunHex} transparent opacity={0.22} />
        </mesh>
      </group>

      {/* Low-poly fluffy clouds */}
      <group ref={cloudsRef}>
        {clouds.map((c, idx) => (
          <group key={idx} position={[c.x, c.y, c.z]} scale={c.s}>
            <mesh>
              <sphereGeometry args={[0.92, 10, 10]} />
              <meshLambertMaterial color="#ffffff" transparent opacity={0.9} />
            </mesh>
            <mesh position={[-0.76, -0.14, 0]}>
              <sphereGeometry args={[0.68, 10, 10]} />
              <meshLambertMaterial color="#fffbeb" transparent opacity={0.86} />
            </mesh>
            <mesh position={[0.8, -0.1, 0]}>
              <sphereGeometry args={[0.74, 10, 10]} />
              <meshLambertMaterial color="#fffbeb" transparent opacity={0.86} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Gliding bird flock */}
      <group ref={birdsRef} position={[-6, 4.75, -7]}>
        {[
          [0, 0, 0],
          [-0.95, 0.36, -0.45],
          [-1.85, -0.12, -0.85],
          [-2.6, 0.25, -1.2],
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

/* Luxury 3D Hero Gold Mystery Box with ribbon, diamond seals & dual orbital halos */
function GoldMysteryBox({ pulse }) {
  const group = useRef();
  const ringRef = useRef();
  const outerRingRef = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y = t * 0.3;
      group.current.position.y = pulse.current + Math.sin(t * 1.45) * 0.16;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.25;
      ringRef.current.rotation.x = Math.PI / 2.35 + Math.sin(t * 0.9) * 0.1;
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = -t * 0.18;
      outerRingRef.current.rotation.y = t * 0.14;
    }
  });

  return (
    <group position={[0, 0.25, 3.15]}>
      <group ref={group}>
        {/* Main metallic gold chest */}
        <mesh>
          <boxGeometry args={[2.0, 1.9, 2.0]} />
          <meshStandardMaterial color="#fbbf24" metalness={0.72} roughness={0.2} emissive="#d97706" emissiveIntensity={0.34} />
        </mesh>
        {/* Cross satin crimson ribbons */}
        <mesh>
          <boxGeometry args={[2.07, 1.94, 0.34]} />
          <meshStandardMaterial color="#dc2626" metalness={0.28} roughness={0.32} />
        </mesh>
        <mesh>
          <boxGeometry args={[0.34, 1.94, 2.07]} />
          <meshStandardMaterial color="#dc2626" metalness={0.28} roughness={0.32} />
        </mesh>
        {/* Front & back golden diamond emblem plaques */}
        <mesh position={[0, 0, 1.06]} rotation={[0, 0, Math.PI / 4]}>
          <boxGeometry args={[0.56, 0.56, 0.08]} />
          <meshStandardMaterial color="#fef08a" metalness={0.8} roughness={0.15} emissive="#fbbf24" emissiveIntensity={0.45} />
        </mesh>
        <mesh position={[0, 0, -1.06]} rotation={[0, 0, Math.PI / 4]}>
          <boxGeometry args={[0.56, 0.56, 0.08]} />
          <meshStandardMaterial color="#fef08a" metalness={0.8} roughness={0.15} emissive="#fbbf24" emissiveIntensity={0.45} />
        </mesh>
        {/* Sculpted lid */}
        <mesh position={[0, 1.02, 0]}>
          <boxGeometry args={[2.24, 0.28, 2.24]} />
          <meshStandardMaterial color="#fef3c7" metalness={0.48} roughness={0.24} />
        </mesh>
        {/* Ribbon bow loops */}
        <mesh position={[-0.38, 1.44, 0]} rotation={[0, 0, 0.52]}>
          <torusGeometry args={[0.38, 0.1, 10, 22]} />
          <meshStandardMaterial color="#ef4444" metalness={0.3} roughness={0.28} />
        </mesh>
        <mesh position={[0.38, 1.44, 0]} rotation={[0, 0, -0.52]}>
          <torusGeometry args={[0.38, 0.1, 10, 22]} />
          <meshStandardMaterial color="#ef4444" metalness={0.3} roughness={0.28} />
        </mesh>
        <mesh position={[0, 1.27, 0]}>
          <sphereGeometry args={[0.18, 12, 12]} />
          <meshStandardMaterial color="#fde047" metalness={0.75} roughness={0.18} />
        </mesh>
        <pointLight intensity={2.2} distance={8} color="#fde68a" />
      </group>

      <mesh ref={ringRef} position={[0, 0.9, 0]}>
        <torusGeometry args={[2.45, 0.035, 10, 64]} />
        <meshBasicMaterial color="#fde68a" transparent opacity={0.74} />
      </mesh>
      <mesh ref={outerRingRef} position={[0, 0.9, 0]} rotation={[Math.PI / 2.05, 0, 0]}>
        <torusGeometry args={[2.98, 0.025, 10, 64]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.34} />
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
      sparkles: ambientOnly ? 16 : highMotion ? (low ? 28 : 54) : 14,
      bloom: !ambientOnly && highMotion && !low,
    };
  }, [highMotion, ambientOnly]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        camera={{ position: [0, 2.75, 11.5], fov: 48 }}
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
        <fog attach="fog" args={[fogHex, 16, 42]} />
        <hemisphereLight intensity={0.9} color="#fff7e6" groundColor="#8a6d45" />
        <directionalLight position={[-9, 14, 9]} intensity={1.22} color="#ffe3b3" />

        <CameraRig highMotion={highMotion && !ambientOnly} />
        <TerracedLandscape palette={palette} waterHex={waterHex} />
        <CountrysideBridge />
        <WoodenBoat highMotion={highMotion} />
        <InstancedCountrysideFoliage palette={palette} highMotion={highMotion} />
        <CountrysideWindmill highMotion={highMotion} />
        <CountrysideHut position={[-6.8, -1.65, -3.4]} scale={1.06} rotationY={0.45} highMotion={highMotion} />
        <CountrysideHut position={[4.5, -2.05, -6.2]} scale={0.78} rotationY={-0.35} withHaystack={false} highMotion={highMotion} />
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

        {/* frames={1} bakes shadow once for optimal GPU performance */}
        <ContactShadows
          frames={1}
          position={[0, -2.45, 0]}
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
              <Bloom intensity={0.52} luminanceThreshold={0.46} luminanceSmoothing={0.85} mipmapBlur />
              <Vignette eskil={false} offset={0.32} darkness={0.36} />
            </EffectComposer>
          )}
        </PerformanceMonitor>
      </Canvas>
    </div>
  );
}
