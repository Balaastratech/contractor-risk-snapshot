"use client";

import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls, Environment } from "@react-three/drei";
import { Suspense, useEffect, useState } from "react";

function Orb() {
  return (
    <Float speed={2} rotationIntensity={1.2} floatIntensity={2}>
      <mesh castShadow receiveShadow>
        <icosahedronGeometry args={[1.2, 1]} />
        <meshStandardMaterial
          color="#38bdf8"
          roughness={0.2}
          metalness={0.7}
          emissive="#0ea5e9"
          emissiveIntensity={0.4}
        />
      </mesh>
    </Float>
  );
}

function Ring() {
  return (
    <mesh rotation-x={-Math.PI / 2} receiveShadow>
      <ringGeometry args={[1.5, 2.2, 64]} />
      <meshStandardMaterial
        color="#0f172a"
        emissive="#1e293b"
        emissiveIntensity={0.3}
        side={2}
      />
    </mesh>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight
        intensity={1.2}
        position={[4, 6, 3]}
        castShadow
        color="#38bdf8"
      />
      <pointLight intensity={0.8} position={[-3, -2, -2]} color="#f97316" />
      <Orb />
      <Ring />
      <Environment preset="city" />
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        autoRotate
        autoRotateSpeed={0.5}
      />
    </>
  );
}

export default function CinematicHero() {
  const [dpr, setDpr] = useState(1.5);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const nextDpr = Math.min(window.devicePixelRatio || 1, 1.5);
      setDpr(nextDpr);
    }
  }, []);

  return (
    <div className="relative h-[260px] w-full overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 shadow-lg">
      <Canvas
        dpr={dpr}
        camera={{ position: [0, 1.6, 4], fov: 45 }}
        shadows
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent" />
    </div>
  );
}
