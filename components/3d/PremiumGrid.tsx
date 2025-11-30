"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

// ============================================================================
// GENTLE WAVE GRID - Digital Landscape
// ============================================================================
const WaveGrid = () => {
  const pointsRef = useRef<THREE.Points>(null);
  const gridSize = 100;
  const spacing = 0.35;
  const totalPoints = gridSize * gridSize;

  const [positions, originalPositions] = useMemo(() => {
    const positions = new Float32Array(totalPoints * 3);
    const originalPositions = new Float32Array(totalPoints * 3);

    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        const index = (i * gridSize + j) * 3;
        const x = (i - gridSize / 2) * spacing;
        const z = (j - gridSize / 2) * spacing;

        positions[index] = x;
        positions[index + 1] = 0;
        positions[index + 2] = z;

        originalPositions[index] = x;
        originalPositions[index + 1] = 0;
        originalPositions[index + 2] = z;
      }
    }

    return [positions, originalPositions];
  }, []);

  // Colors - gradient from blue to pink based on position
  const colors = useMemo(() => {
    const colors = new Float32Array(totalPoints * 3);
    const blue = new THREE.Color("#3b82f6");
    const purple = new THREE.Color("#8b5cf6");
    const pink = new THREE.Color("#ec4899");

    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        const index = (i * gridSize + j) * 3;
        const t = (i + j) / (gridSize * 2);
        
        // Blend through blue -> purple -> pink
        let color;
        if (t < 0.5) {
          color = blue.clone().lerp(purple, t * 2);
        } else {
          color = purple.clone().lerp(pink, (t - 0.5) * 2);
        }

        colors[index] = color.r;
        colors[index + 1] = color.g;
        colors[index + 2] = color.b;
      }
    }

    return colors;
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;

    const time = state.clock.elapsedTime * 0.3; // Slow, elegant movement
    const posArray = pointsRef.current.geometry.attributes.position.array as Float32Array;

    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        const index = (i * gridSize + j) * 3;
        const x = originalPositions[index];
        const z = originalPositions[index + 2];

        // Gentle wave function - multiple soft waves combined
        const wave1 = Math.sin(x * 0.5 + time) * 0.3;
        const wave2 = Math.sin(z * 0.4 + time * 0.8) * 0.2;
        const wave3 = Math.sin((x + z) * 0.3 + time * 0.5) * 0.15;

        posArray[index + 1] = wave1 + wave2 + wave3;
      }
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef} rotation={[-Math.PI / 2.8, 0, Math.PI / 12]} position={[0, -4, 2]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
};

// ============================================================================
// RISING SPARKS - Gentle upward particles
// ============================================================================
const RisingSparks = ({ count = 40 }: { count?: number }) => {
  const pointsRef = useRef<THREE.Points>(null);

  const [positions, velocities, colors, sizes] = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    const colorOptions = [
      new THREE.Color("#3b82f6"),
      new THREE.Color("#8b5cf6"),
      new THREE.Color("#ec4899"),
      new THREE.Color("#60a5fa"),
    ];

    for (let i = 0; i < count; i++) {
      // Spread across the entire viewport area
      positions[i * 3] = (Math.random() - 0.5) * 25;
      positions[i * 3 + 1] = Math.random() * -6 - 5; // Start below
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;

      // Very slow upward velocity
      velocities[i] = 0.002 + Math.random() * 0.003;

      // Random color from palette
      const color = colorOptions[Math.floor(Math.random() * colorOptions.length)];
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;

      // Varying sizes
      sizes[i] = 0.03 + Math.random() * 0.04;
    }

    return [positions, velocities, colors, sizes];
  }, [count]);

  useFrame(() => {
    if (!pointsRef.current) return;

    const posArray = pointsRef.current.geometry.attributes.position.array as Float32Array;

    for (let i = 0; i < count; i++) {
      // Gentle rise
      posArray[i * 3 + 1] += velocities[i];

      // Subtle horizontal drift
      posArray[i * 3] += Math.sin(posArray[i * 3 + 1] * 0.5) * 0.001;

      // Reset when too high
      if (posArray[i * 3 + 1] > 8) {
        posArray[i * 3] = (Math.random() - 0.5) * 25;
        posArray[i * 3 + 1] = -6;
        posArray[i * 3 + 2] = (Math.random() - 0.5) * 20;
      }
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        vertexColors
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
};

// ============================================================================
// AMBIENT GLOW - Soft floating light orbs
// ============================================================================
const AmbientGlow = () => {
  const groupRef = useRef<THREE.Group>(null);

  const orbs = useMemo(() => {
    return [
      { position: [-8, 2, -6] as [number, number, number], color: "#3b82f6", scale: 2.5, speed: 0.3 },
      { position: [8, 1, -4] as [number, number, number], color: "#ec4899", scale: 2, speed: 0.4 },
      { position: [0, 5, -8] as [number, number, number], color: "#8b5cf6", scale: 3, speed: 0.25 },
      { position: [-5, -3, 0] as [number, number, number], color: "#60a5fa", scale: 1.8, speed: 0.35 },
      { position: [6, 3, -5] as [number, number, number], color: "#a78bfa", scale: 1.6, speed: 0.45 },
      { position: [-7, -4, -2] as [number, number, number], color: "#8b5cf6", scale: 2.2, speed: 0.3 },
      { position: [7, -2, -3] as [number, number, number], color: "#3b82f6", scale: 1.8, speed: 0.35 },
      { position: [0, -5, 2] as [number, number, number], color: "#ec4899", scale: 2.4, speed: 0.28 },
      { position: [-4, 4, -4] as [number, number, number], color: "#60a5fa", scale: 1.5, speed: 0.4 },
    ];
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    
    groupRef.current.children.forEach((child, i) => {
      const orb = orbs[i];
      const time = state.clock.elapsedTime * orb.speed;
      
      // Very gentle floating motion
      child.position.y = orb.position[1] + Math.sin(time) * 0.2;
      child.position.x = orb.position[0] + Math.sin(time * 0.7) * 0.1;
    });
  });

  return (
    <group ref={groupRef}>
      {orbs.map((orb, i) => (
        <mesh key={i} position={orb.position} scale={orb.scale}>
          <sphereGeometry args={[0.5, 16, 16]} />
          <meshBasicMaterial
            color={orb.color}
            transparent
            opacity={0.08}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}
    </group>
  );
};

// ============================================================================
// MAIN SCENE
// ============================================================================
const Scene = () => {
  return (
    <>
      {/* Soft ambient lighting */}
      <ambientLight intensity={0.1} />
      
      {/* Colored point lights for atmosphere */}
      <pointLight position={[-5, 3, 2]} intensity={0.3} color="#3b82f6" distance={15} />
      <pointLight position={[5, 2, 2]} intensity={0.3} color="#ec4899" distance={15} />
      <pointLight position={[0, 4, -2]} intensity={0.2} color="#8b5cf6" distance={12} />

      {/* The wave grid landscape */}
      <WaveGrid />

      {/* Rising spark particles */}
      <RisingSparks count={60} />

      {/* Ambient glow orbs */}
      <AmbientGlow />
    </>
  );
};

// ============================================================================
// EXPORTED COMPONENT
// ============================================================================
export const PremiumGrid = () => {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden">
      <Canvas
        camera={{ position: [0, 4, 10], fov: 65, near: 0.1, far: 100 }}
        dpr={[1, 2]}
        gl={{ 
          antialias: true, 
          alpha: true,
          powerPreference: "high-performance"
        }}
        style={{ 
          background: "transparent", 
          width: "100%", 
          height: "100%",
          position: "absolute",
          top: 0,
          left: 0,
        }}
      >
        <Scene />
      </Canvas>
    </div>
  );
};
