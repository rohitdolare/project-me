"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshTransmissionMaterial, Environment } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function GlassShard({
  position,
  rotation,
  scale,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
}) {
  return (
    <Float speed={1.4} rotationIntensity={0.35} floatIntensity={0.6}>
      <mesh position={position} rotation={rotation} scale={scale}>
        <boxGeometry args={[1, 1, 0.08]} />
        <MeshTransmissionMaterial
          backside
          samples={6}
          resolution={256}
          transmission={0.95}
          roughness={0.12}
          thickness={0.55}
          ior={1.4}
          chromaticAberration={0.06}
          anisotropy={0.2}
          distortion={0.15}
          distortionScale={0.25}
          temporalDistortion={0.1}
          color="#b8ecff"
        />
      </mesh>
    </Float>
  );
}

function OrbitalField() {
  const group = useRef<THREE.Group>(null);
  const points = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const count = 180;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.2 + Math.random() * 3.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.55;
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return g;
  }, []);

  useFrame((_, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.08;
      group.current.rotation.x += delta * 0.02;
    }
  });

  return (
    <group ref={group}>
      <points geometry={points}>
        <pointsMaterial
          size={0.025}
          color="#7ee0ff"
          transparent
          opacity={0.7}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  );
}

function Scene() {
  const core = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!core.current) return;
    const t = state.clock.elapsedTime;
    core.current.rotation.x = t * 0.15;
    core.current.rotation.y = t * 0.22;
  });

  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 2]} intensity={1.2} color="#c8f4ff" />
      <pointLight position={[-4, -2, -3]} intensity={1.4} color="#d4a574" />
      <OrbitalField />
      <mesh ref={core} scale={0.85}>
        <icosahedronGeometry args={[1, 0]} />
        <MeshTransmissionMaterial
          backside
          samples={8}
          resolution={320}
          transmission={1}
          roughness={0.05}
          thickness={1.2}
          ior={1.5}
          chromaticAberration={0.12}
          anisotropy={0.3}
          color="#9fe8ff"
        />
      </mesh>
      <GlassShard position={[-2.1, 0.8, -0.4]} rotation={[0.4, 0.8, 0.2]} scale={[1.4, 0.9, 1]} />
      <GlassShard position={[2.2, -0.4, 0.3]} rotation={[-0.3, -0.6, 0.4]} scale={[1.1, 1.5, 1]} />
      <GlassShard position={[0.3, 1.6, -1.2]} rotation={[0.8, 0.2, -0.5]} scale={[0.9, 0.7, 1]} />
      <GlassShard position={[-1.2, -1.3, 0.8]} rotation={[0.2, 1.1, 0.6]} scale={[1.2, 0.6, 1]} />
      <Environment preset="night" />
    </>
  );
}

export function HeroScene() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6.2], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Scene />
      </Canvas>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg via-transparent to-bg/40" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-bg/70 via-transparent to-bg/50" />
    </div>
  );
}
