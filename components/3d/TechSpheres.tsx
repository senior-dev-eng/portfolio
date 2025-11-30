"use client";

import React, { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Text, Html } from "@react-three/drei";
import * as THREE from "three";

interface TechItem {
  name: string;
  color: string;
  position: [number, number, number];
}

const techStack: TechItem[] = [
  { name: "React", color: "#61dafb", position: [-3, 1.5, 0] },
  { name: "TypeScript", color: "#3178c6", position: [3, 1.5, 0] },
  { name: "Next.js", color: "#ffffff", position: [0, 2.5, -1] },
  { name: "Node.js", color: "#68a063", position: [-2, -1, 1] },
  { name: "Three.js", color: "#049ef4", position: [2, -1, 1] },
  { name: "Tailwind", color: "#38bdf8", position: [0, -2, 0] },
  { name: "Python", color: "#ffd43b", position: [-3.5, 0, -1] },
  { name: "MongoDB", color: "#00ed64", position: [3.5, 0, -1] },
];

const TechSphere = ({ tech, index }: { tech: TechItem; index: number }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      // Gentle floating animation
      meshRef.current.position.y =
        tech.position[1] + Math.sin(state.clock.elapsedTime + index) * 0.2;
      
      // Rotate on hover
      if (hovered) {
        meshRef.current.rotation.y += 0.02;
      }
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group position={tech.position}>
        {/* Outer glow ring */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.8, 0.02, 16, 100]} />
          <meshBasicMaterial color={tech.color} transparent opacity={hovered ? 0.8 : 0.3} />
        </mesh>

        {/* Main sphere */}
        <mesh
          ref={meshRef}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
          scale={hovered ? 1.2 : 1}
        >
          <sphereGeometry args={[0.5, 32, 32]} />
          <meshPhysicalMaterial
            color={tech.color}
            metalness={0.3}
            roughness={0.2}
            transmission={0.5}
            thickness={0.5}
            envMapIntensity={1}
            emissive={tech.color}
            emissiveIntensity={hovered ? 0.5 : 0.1}
          />
        </mesh>

        {/* Tech name label */}
        <Html
          position={[0, -0.9, 0]}
          center
          style={{
            transition: "all 0.3s",
            opacity: hovered ? 1 : 0.7,
            transform: hovered ? "scale(1.1)" : "scale(1)",
          }}
        >
          <div
            className="px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap"
            style={{
              backgroundColor: `${tech.color}20`,
              color: tech.color,
              border: `1px solid ${tech.color}40`,
            }}
          >
            {tech.name}
          </div>
        </Html>
      </group>
    </Float>
  );
};

// Central rotating core
const CentralCore = () => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.2;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Inner core */}
      <mesh>
        <icosahedronGeometry args={[0.5, 2]} />
        <meshPhysicalMaterial
          color="#8b5cf6"
          metalness={0.9}
          roughness={0.1}
          emissive="#8b5cf6"
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* Orbiting rings */}
      {[0, 1, 2].map((i) => (
        <mesh key={i} rotation={[Math.PI / 2 + i * 0.3, i * 0.5, 0]}>
          <torusGeometry args={[1 + i * 0.3, 0.01, 16, 100]} />
          <meshBasicMaterial
            color={["#3b82f6", "#8b5cf6", "#ec4899"][i]}
            transparent
            opacity={0.5}
          />
        </mesh>
      ))}
    </group>
  );
};

const Scene = () => {
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#ffffff" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8b5cf6" />
      <spotLight
        position={[0, 10, 0]}
        angle={0.3}
        penumbra={1}
        intensity={0.5}
        color="#3b82f6"
      />

      {/* Central core */}
      <CentralCore />

      {/* Tech spheres */}
      {techStack.map((tech, index) => (
        <TechSphere key={tech.name} tech={tech} index={index} />
      ))}
    </>
  );
};

export const TechSpheres = () => {
  return (
    <div className="w-full h-[500px] md:h-[600px]">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 50 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <Scene />
      </Canvas>
    </div>
  );
};
