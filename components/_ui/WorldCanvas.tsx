"use client";

import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import * as THREE from "three";

// ── Camera journey path ─────────────────────────────────────────
// Curves from z=8 (hero) through to z=-20 (contact)
const PATH = new THREE.CatmullRomCurve3(
  [
    [  0,    0,    8  ],
    [  1.2,  0.6,  4  ],
    [ -0.8,  1.2,  0  ],
    [  2,   -0.6, -4  ],
    [ -1.2,  0.4, -8  ],
    [  0.6,  1.4, -12 ],
    [ -1.8, -0.4, -16 ],
    [  0,    0,  -20  ],
  ].map(([x, y, z]) => new THREE.Vector3(x, y, z)),
  false,
  "catmullrom",
  0.5
);

// ── Floating wireframe shapes ────────────────────────────────────
type ShapeType = 0 | 1 | 2;

const SHAPES: { pos: [number, number, number]; type: ShapeType; speed: number }[] = [
  { pos: [  3.8,  2.2,   3.5 ], type: 0, speed: 0.65 },
  { pos: [ -3.2, -1.8,   0.5 ], type: 1, speed: 1.05 },
  { pos: [  4.2,  1.2,  -2.5 ], type: 2, speed: 0.85 },
  { pos: [ -3.6,  2.4,  -5.5 ], type: 0, speed: 1.20 },
  { pos: [  3.0, -2.4,  -8.5 ], type: 1, speed: 0.75 },
  { pos: [ -4.0,  1.0, -11.5 ], type: 2, speed: 0.95 },
  { pos: [  2.8,  3.2, -14.5 ], type: 0, speed: 0.60 },
  { pos: [ -2.2, -2.8, -17.5 ], type: 1, speed: 1.10 },
];

function WireShape({
  position,
  type,
  speed,
}: {
  position: [number, number, number];
  type: ShapeType;
  speed: number;
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime() * speed;
    ref.current.rotation.x = t * 0.18;
    ref.current.rotation.y = t * 0.27;
    ref.current.rotation.z = t * 0.09;
  });

  return (
    <mesh ref={ref} position={position}>
      {type === 0 && <icosahedronGeometry args={[0.55, 0]} />}
      {type === 1 && <octahedronGeometry  args={[0.50, 0]} />}
      {type === 2 && <torusGeometry       args={[0.42, 0.13, 6, 18]} />}
      <meshBasicMaterial color="#f59e0b" wireframe transparent opacity={0.18} />
    </mesh>
  );
}

// ── Particles scattered along the journey path ───────────────────
function PathParticles() {
  const positions = useMemo(() => {
    const count = 800;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const t   = i / count;
      const pt  = PATH.getPoint(t);
      // Spread particles in a loose tube around the path
      const r   = Math.random() * 4 + 0.5;
      const ang = Math.random() * Math.PI * 2;
      arr[i * 3]     = pt.x + Math.cos(ang) * r;
      arr[i * 3 + 1] = pt.y + Math.sin(ang) * r;
      arr[i * 3 + 2] = pt.z + (Math.random() - 0.5) * 2;
    }
    return arr;
  }, []);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#f59e0b"
        transparent
        opacity={0.35}
        sizeAttenuation
      />
    </points>
  );
}

// ── Scene — scroll drives the camera ────────────────────────────
function Scene() {
  const { camera } = useThree();
  const scrollProgress = useRef(0);
  const targetPos  = useRef(new THREE.Vector3());
  const targetLook = useRef(new THREE.Vector3());

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress.current = max > 0 ? Math.min(window.scrollY / max, 0.999) : 0;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useFrame(() => {
    const t = scrollProgress.current;
    PATH.getPoint(t,                    targetPos.current);
    PATH.getPoint(Math.min(t + 0.04, 1), targetLook.current);
    camera.position.lerp(targetPos.current,  0.06);
    camera.lookAt(targetLook.current);
  });

  return (
    <>
      <PathParticles />
      <Stars
        radius={40}
        depth={60}
        count={900}
        factor={1.4}
        saturation={0}
        speed={0.25}
      />
      {SHAPES.map((s, i) => (
        <WireShape key={i} position={s.pos} type={s.type} speed={s.speed} />
      ))}
    </>
  );
}

// ── Canvas export ────────────────────────────────────────────────
export default function WorldCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 70 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: false }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: -1,
        pointerEvents: "none",
      }}
    >
      <Scene />
    </Canvas>
  );
}
