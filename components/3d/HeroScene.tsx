"use client";

import React, { useRef, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Float,
  MeshDistortMaterial,
  Environment,
  Sphere,
  Box,
  Torus,
  Icosahedron,
  Stars,
} from "@react-three/drei";
import * as THREE from "three";

// Mouse-reactive floating blob
const ReactiveBlob = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const { viewport, pointer } = useThree();

  useFrame((state) => {
    if (meshRef.current) {
      // Follow mouse with smooth lerp
      meshRef.current.position.x = THREE.MathUtils.lerp(
        meshRef.current.position.x,
        pointer.x * 2,
        0.05
      );
      meshRef.current.position.y = THREE.MathUtils.lerp(
        meshRef.current.position.y,
        pointer.y * 2,
        0.05
      );

      // Gentle rotation
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <Sphere ref={meshRef} args={[1.5, 64, 64]} position={[0, 0, 0]}>
      <MeshDistortMaterial
        color="#8b5cf6"
        attach="material"
        distort={0.4}
        speed={2}
        roughness={0.2}
        metalness={0.8}
      />
    </Sphere>
  );
};

// Floating geometric shapes around the scene
const FloatingGeometries = () => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  const shapes = [
    { position: [-4, 2, -3] as [number, number, number], color: "#3b82f6", type: "box" },
    { position: [4, -2, -2] as [number, number, number], color: "#ec4899", type: "icosahedron" },
    { position: [-3, -2, -4] as [number, number, number], color: "#06b6d4", type: "torus" },
    { position: [3, 2, -3] as [number, number, number], color: "#8b5cf6", type: "sphere" },
    { position: [0, 3, -5] as [number, number, number], color: "#f59e0b", type: "box" },
    { position: [-5, 0, -4] as [number, number, number], color: "#10b981", type: "icosahedron" },
    { position: [5, 0, -3] as [number, number, number], color: "#ef4444", type: "torus" },
  ];

  return (
    <group ref={groupRef}>
      {shapes.map((shape, i) => (
        <Float
          key={i}
          speed={1 + Math.random()}
          rotationIntensity={1}
          floatIntensity={2}
        >
          <mesh position={shape.position} scale={0.3 + Math.random() * 0.3}>
            {shape.type === "box" && <boxGeometry args={[1, 1, 1]} />}
            {shape.type === "sphere" && <sphereGeometry args={[0.5, 32, 32]} />}
            {shape.type === "icosahedron" && <icosahedronGeometry args={[0.5, 0]} />}
            {shape.type === "torus" && <torusGeometry args={[0.5, 0.2, 16, 32]} />}
            <meshStandardMaterial
              color={shape.color}
              metalness={0.8}
              roughness={0.2}
              emissive={shape.color}
              emissiveIntensity={0.2}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
};

// Glowing orbs
const GlowingOrbs = () => {
  const orbs = [
    { position: [-2, 1, -2] as [number, number, number], color: "#8b5cf6", scale: 0.3 },
    { position: [2, -1, -3] as [number, number, number], color: "#3b82f6", scale: 0.25 },
    { position: [0, 2, -4] as [number, number, number], color: "#ec4899", scale: 0.2 },
    { position: [-3, -1, -2] as [number, number, number], color: "#06b6d4", scale: 0.35 },
    { position: [3, 1, -3] as [number, number, number], color: "#f59e0b", scale: 0.28 },
  ];

  return (
    <>
      {orbs.map((orb, i) => (
        <Float key={i} speed={2} floatIntensity={1}>
          <mesh position={orb.position} scale={orb.scale}>
            <sphereGeometry args={[1, 32, 32]} />
            <meshBasicMaterial color={orb.color} transparent opacity={0.6} />
          </mesh>
          {/* Glow effect */}
          <pointLight
            position={orb.position}
            color={orb.color}
            intensity={0.5}
            distance={3}
          />
        </Float>
      ))}
    </>
  );
};

// Wireframe grid floor
const GridFloor = () => {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3, 0]}>
      <planeGeometry args={[50, 50, 50, 50]} />
      <meshBasicMaterial color="#8b5cf6" wireframe transparent opacity={0.1} />
    </mesh>
  );
};

const Scene = () => {
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.3} />
      <directionalLight position={[10, 10, 5]} intensity={0.5} />
      <pointLight position={[-10, 10, -10]} intensity={0.3} color="#8b5cf6" />
      <pointLight position={[10, -10, 10]} intensity={0.3} color="#3b82f6" />

      {/* Stars background */}
      <Stars
        radius={100}
        depth={50}
        count={3000}
        factor={4}
        saturation={0}
        fade
        speed={1}
      />

      {/* Main reactive blob */}
      <ReactiveBlob />

      {/* Floating shapes */}
      <FloatingGeometries />

      {/* Glowing orbs */}
      <GlowingOrbs />

      {/* Grid floor */}
      <GridFloor />

      {/* Environment for reflections */}
      <Environment preset="night" />
    </>
  );
};

// Loading fallback
const Loader = () => {
  return (
    <mesh>
      <sphereGeometry args={[0.5, 32, 32]} />
      <meshBasicMaterial color="#8b5cf6" wireframe />
    </mesh>
  );
};

export const HeroScene = () => {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 60 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={<Loader />}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
};
