"use client";

import React, { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

// ============================================================================
// INTERACTIVE NEURAL NETWORK
// ============================================================================
const InteractiveNeuralNetwork = () => {
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const nodeCount = 200;

  // Store original positions for mouse interaction
  const originalPositions = useRef<Float32Array | null>(null);

  const [positions, colors, connections, connectionColors] = useMemo(() => {
    const positions = new Float32Array(nodeCount * 3);
    const colors = new Float32Array(nodeCount * 3);

    const colorPalette = [
      new THREE.Color("#3b82f6"),
      new THREE.Color("#8b5cf6"),
      new THREE.Color("#ec4899"),
      new THREE.Color("#06b6d4"),
      new THREE.Color("#a78bfa"),
      new THREE.Color("#60a5fa"),
    ];

    // Spread nodes across the entire viewport
    for (let i = 0; i < nodeCount; i++) {
      // Wide spread across X, Y, and Z
      positions[i * 3] = (Math.random() - 0.5) * 28;     // X: -14 to 14
      positions[i * 3 + 1] = (Math.random() - 0.5) * 18; // Y: -9 to 9
      positions[i * 3 + 2] = (Math.random() - 0.5) * 15 - 5; // Z: -12.5 to 2.5

      const color = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    // Store original positions
    originalPositions.current = new Float32Array(positions);

    // Create connections between nearby nodes
    const connectionPositions: number[] = [];
    const connectionColorsArr: number[] = [];
    const connectionThreshold = 3.5;

    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        const dx = positions[i * 3] - positions[j * 3];
        const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
        const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
        const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (distance < connectionThreshold && Math.random() > 0.6) {
          connectionPositions.push(
            positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2],
            positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2]
          );
          
          // Gradient colors for lines
          const color1 = colorPalette[Math.floor(Math.random() * colorPalette.length)];
          const color2 = colorPalette[Math.floor(Math.random() * colorPalette.length)];
          connectionColorsArr.push(color1.r, color1.g, color1.b);
          connectionColorsArr.push(color2.r, color2.g, color2.b);
        }
      }
    }

    return [
      positions, 
      colors, 
      new Float32Array(connectionPositions),
      new Float32Array(connectionColorsArr)
    ];
  }, []);

  // Track mouse position
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useFrame((state) => {
    if (!pointsRef.current || !originalPositions.current) return;

    const time = state.clock.elapsedTime;
    const posArray = pointsRef.current.geometry.attributes.position.array as Float32Array;
    const origPos = originalPositions.current;

    // Mouse position in 3D space
    const mouseX = mouseRef.current.x * 12;
    const mouseY = mouseRef.current.y * 8;

    for (let i = 0; i < nodeCount; i++) {
      const ix = i * 3;
      const iy = i * 3 + 1;
      const iz = i * 3 + 2;

      // Get original position
      const ox = origPos[ix];
      const oy = origPos[iy];
      const oz = origPos[iz];

      // Calculate distance from mouse
      const dx = ox - mouseX;
      const dy = oy - mouseY;
      const distance = Math.sqrt(dx * dx + dy * dy);

      // Mouse repulsion effect
      const repulsionRadius = 4;
      const repulsionStrength = 2;
      let repelX = 0;
      let repelY = 0;

      if (distance < repulsionRadius && distance > 0) {
        const force = (1 - distance / repulsionRadius) * repulsionStrength;
        repelX = (dx / distance) * force;
        repelY = (dy / distance) * force;
      }

      // Gentle floating animation
      const floatX = Math.sin(time * 0.3 + i * 0.1) * 0.1;
      const floatY = Math.cos(time * 0.2 + i * 0.15) * 0.15;
      const floatZ = Math.sin(time * 0.25 + i * 0.12) * 0.1;

      // Apply position with smooth lerp
      posArray[ix] = THREE.MathUtils.lerp(posArray[ix], ox + repelX + floatX, 0.08);
      posArray[iy] = THREE.MathUtils.lerp(posArray[iy], oy + repelY + floatY, 0.08);
      posArray[iz] = oz + floatZ;
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true;

    // Subtle rotation
    if (linesRef.current) {
      linesRef.current.rotation.y = Math.sin(time * 0.05) * 0.02;
    }
  });

  return (
    <group>
      {/* Nodes */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.12}
          vertexColors
          transparent
          opacity={0.9}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Connection lines */}
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[connections, 3]} />
          <bufferAttribute attach="attributes-color" args={[connectionColors, 3]} />
        </bufferGeometry>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={0.25}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
    </group>
  );
};

// ============================================================================
// FLOATING GEOMETRIC SHAPES
// ============================================================================
const FloatingShapes = () => {
  const groupRef = useRef<THREE.Group>(null);

  const shapes = useMemo(() => [
    { position: [-10, 4, -10], scale: 0.6, speed: 0.3, type: "octahedron" },
    { position: [11, -3, -8], scale: 0.5, speed: 0.4, type: "icosahedron" },
    { position: [-8, -5, -6], scale: 0.4, speed: 0.35, type: "octahedron" },
    { position: [9, 5, -12], scale: 0.55, speed: 0.25, type: "icosahedron" },
    { position: [0, -6, -7], scale: 0.35, speed: 0.45, type: "octahedron" },
    { position: [-12, 0, -9], scale: 0.45, speed: 0.32, type: "icosahedron" },
    { position: [12, 2, -11], scale: 0.5, speed: 0.38, type: "octahedron" },
  ], []);

  useFrame((state) => {
    if (!groupRef.current) return;
    
    groupRef.current.children.forEach((child, i) => {
      const shape = shapes[i];
      const time = state.clock.elapsedTime * shape.speed;
      
      child.position.y = shape.position[1] + Math.sin(time) * 0.8;
      child.rotation.x = time * 0.5;
      child.rotation.y = time * 0.3;
    });
  });

  return (
    <group ref={groupRef}>
      {shapes.map((shape, i) => (
        <mesh key={i} position={shape.position as [number, number, number]} scale={shape.scale}>
          {shape.type === "octahedron" ? (
            <octahedronGeometry args={[1, 0]} />
          ) : (
            <icosahedronGeometry args={[1, 0]} />
          )}
          <meshBasicMaterial
            color={["#3b82f6", "#8b5cf6", "#ec4899", "#06b6d4"][i % 4]}
            wireframe
            transparent
            opacity={0.35}
          />
        </mesh>
      ))}
    </group>
  );
};

// ============================================================================
// PARTICLE DUST
// ============================================================================
const ParticleDust = ({ count = 150 }: { count?: number }) => {
  const pointsRef = useRef<THREE.Points>(null);

  const [positions, colors] = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const colorOptions = [
      new THREE.Color("#3b82f6"),
      new THREE.Color("#8b5cf6"),
      new THREE.Color("#ec4899"),
    ];

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 35;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 25;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20 - 8;

      const color = colorOptions[Math.floor(Math.random() * colorOptions.length)];
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    return [positions, colors];
  }, [count]);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.008;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        vertexColors
        transparent
        opacity={0.5}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

// ============================================================================
// MOUSE GLOW EFFECT
// ============================================================================
const MouseGlow = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useFrame(() => {
    if (meshRef.current) {
      const targetX = mouseRef.current.x * 12;
      const targetY = mouseRef.current.y * 8;
      
      meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, targetX, 0.1);
      meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, targetY, 0.1);
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -2]}>
      <sphereGeometry args={[2, 32, 32]} />
      <meshBasicMaterial
        color="#8b5cf6"
        transparent
        opacity={0.06}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
};

// ============================================================================
// MAIN SCENE
// ============================================================================
const Scene = () => {
  return (
    <>
      <ambientLight intensity={0.1} />
      <pointLight position={[15, 10, 10]} intensity={0.15} color="#3b82f6" />
      <pointLight position={[-15, -10, -10]} intensity={0.15} color="#ec4899" />

      <InteractiveNeuralNetwork />
      <FloatingShapes />
      <ParticleDust count={200} />
      <MouseGlow />
    </>
  );
};

// ============================================================================
// EXPORTED COMPONENT
// ============================================================================
export const FuturisticScene = () => {
  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 12], fov: 60 }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{
          background: "transparent",
          position: "absolute",
          inset: 0,
        }}
      >
        <Scene />
      </Canvas>
    </div>
  );
};
