"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";
import { useMousePosition } from "@/hooks/useMousePosition";

function ParticleField() {
  const ref = useRef<THREE.Points>(null);
  const mousePosition = useMousePosition();

  // Generate random positions for particles
  const particles = useMemo(() => {
    const positions = new Float32Array(2000 * 3);
    for (let i = 0; i < 2000; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return positions;
  }, []);

  useFrame((state) => {
    if (!ref.current) return;

    // Slow rotation
    ref.current.rotation.y = state.clock.elapsedTime * 0.02;
    ref.current.rotation.x = state.clock.elapsedTime * 0.01;

    // Mouse parallax effect
    ref.current.position.x = THREE.MathUtils.lerp(
      ref.current.position.x,
      -mousePosition.normalizedX * 0.5,
      0.02
    );
    ref.current.position.y = THREE.MathUtils.lerp(
      ref.current.position.y,
      mousePosition.normalizedY * 0.5,
      0.02
    );
  });

  return (
    <Points ref={ref} positions={particles} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#6366F1"
        size={0.02}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.6}
      />
    </Points>
  );
}

function WireframeSphere() {
  const ref = useRef<THREE.Mesh>(null);
  const mousePosition = useMousePosition();

  useFrame((state) => {
    if (!ref.current) return;

    // Slow rotation
    ref.current.rotation.y = state.clock.elapsedTime * 0.05;
    ref.current.rotation.x = state.clock.elapsedTime * 0.02;

    // Mouse parallax (opposite direction)
    ref.current.position.x = THREE.MathUtils.lerp(
      ref.current.position.x,
      mousePosition.normalizedX * 0.3,
      0.02
    );
    ref.current.position.y = THREE.MathUtils.lerp(
      ref.current.position.y,
      -mousePosition.normalizedY * 0.3,
      0.02
    );
  });

  return (
    <mesh ref={ref} position={[1, 0, -2]}>
      <torusKnotGeometry args={[1.5, 0.4, 100, 16]} />
      <meshBasicMaterial
        color="#6366F1"
        wireframe
        transparent
        opacity={0.15}
      />
    </mesh>
  );
}

export default function HeroScene() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <ParticleField />
        <WireframeSphere />
      </Canvas>
    </div>
  );
}
