"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, MeshWobbleMaterial, Icosahedron, Octahedron, Torus, TorusKnot } from "@react-three/drei";
import * as THREE from "three";

// Individual floating shape component
const FloatingShape = ({
  position,
  shape,
  color,
  speed = 1,
  distort = 0.3,
  scale = 1,
}: {
  position: [number, number, number];
  shape: "icosahedron" | "octahedron" | "torus" | "torusKnot";
  color: string;
  speed?: number;
  distort?: number;
  scale?: number;
}) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2 * speed;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3 * speed;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      {shape === "icosahedron" && (
        <Icosahedron ref={meshRef} args={[1, 1]} position={position} scale={scale}>
          <MeshDistortMaterial
            color={color}
            attach="material"
            distort={distort}
            speed={2}
            roughness={0.2}
            metalness={0.8}
          />
        </Icosahedron>
      )}
      {shape === "octahedron" && (
        <Octahedron ref={meshRef} args={[1, 0]} position={position} scale={scale}>
          <MeshDistortMaterial
            color={color}
            attach="material"
            distort={distort}
            speed={2}
            roughness={0.2}
            metalness={0.8}
          />
        </Octahedron>
      )}
      {shape === "torus" && (
        <Torus ref={meshRef} args={[1, 0.4, 16, 32]} position={position} scale={scale}>
          <MeshDistortMaterial
            color={color}
            attach="material"
            distort={distort}
            speed={2}
            roughness={0.2}
            metalness={0.8}
          />
        </Torus>
      )}
      {shape === "torusKnot" && (
        <TorusKnot ref={meshRef} args={[0.8, 0.3, 100, 16]} position={position} scale={scale}>
          <MeshDistortMaterial
            color={color}
            attach="material"
            distort={distort}
            speed={2}
            roughness={0.2}
            metalness={0.8}
          />
        </TorusKnot>
      )}
    </Float>
  );
};

// Glass sphere with refraction
const GlassSphere = ({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime) * 0.3;
    }
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <sphereGeometry args={[1, 32, 32]} />
      <meshPhysicalMaterial
        color="#8b5cf6"
        transmission={0.9}
        thickness={0.5}
        roughness={0.1}
        metalness={0}
        ior={1.5}
        envMapIntensity={1}
      />
    </mesh>
  );
};

// Wireframe shape
const WireframeShape = ({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.1;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.15;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial color="#3b82f6" wireframe />
      </mesh>
    </Float>
  );
};

// Main scene with all shapes
const Scene = () => {
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} color="#ffffff" />
      <pointLight position={[-10, -10, -5]} intensity={0.5} color="#8b5cf6" />
      <pointLight position={[10, -10, 5]} intensity={0.5} color="#3b82f6" />

      {/* Floating shapes */}
      <FloatingShape
        position={[-4, 2, -2]}
        shape="icosahedron"
        color="#8b5cf6"
        scale={0.8}
        speed={0.8}
      />
      <FloatingShape
        position={[4, -1, -3]}
        shape="octahedron"
        color="#3b82f6"
        scale={0.6}
        speed={1.2}
      />
      <FloatingShape
        position={[-3, -2, -1]}
        shape="torus"
        color="#ec4899"
        scale={0.5}
        speed={0.6}
        distort={0.2}
      />
      <FloatingShape
        position={[3, 2, -4]}
        shape="torusKnot"
        color="#06b6d4"
        scale={0.4}
        speed={1}
      />

      {/* Glass spheres */}
      <GlassSphere position={[2, 0, -2]} scale={0.6} />
      <GlassSphere position={[-2, 1, -3]} scale={0.4} />

      {/* Wireframe shapes */}
      <WireframeShape position={[0, -2, -5]} scale={1.5} />
      <WireframeShape position={[-5, 0, -4]} scale={0.8} />
      <WireframeShape position={[5, 1, -3]} scale={0.6} />
    </>
  );
};

// Main component
export const FloatingShapes = () => {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <Scene />
      </Canvas>
    </div>
  );
};
