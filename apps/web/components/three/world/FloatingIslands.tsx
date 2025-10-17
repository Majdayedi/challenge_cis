'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

export function FloatingIslands() {
  return (
    <group>
      {/* Main Central Island */}
      <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.3}>
        <Island position={[0, 0, 0]} scale={2} color="#5FD068" />
      </Float>

      {/* Smaller Surrounding Islands */}
      <Float speed={2} rotationIntensity={0.15} floatIntensity={0.4}>
        <Island position={[4, -0.5, 2]} scale={1} color="#7AE582" />
      </Float>

      <Float speed={1.8} rotationIntensity={0.12} floatIntensity={0.35}>
        <Island position={[-5, -1, -1]} scale={1.2} color="#6BD674" />
      </Float>

      <Float speed={2.2} rotationIntensity={0.18} floatIntensity={0.45}>
        <Island position={[3, -0.8, -4]} scale={0.8} color="#8BF093" />
      </Float>

      <Float speed={1.6} rotationIntensity={0.1} floatIntensity={0.3}>
        <Island position={[-3, -0.6, 3]} scale={0.9} color="#70D97A" />
      </Float>

      {/* Tiny Floating Rocks */}
      <FloatingRock position={[6, 2, -2]} scale={0.3} />
      <FloatingRock position={[-6, 1.5, 1]} scale={0.25} />
      <FloatingRock position={[2, 3, -5]} scale={0.2} />
      <FloatingRock position={[-4, 2.5, -3]} scale={0.28} />
    </group>
  );
}

interface IslandProps {
  position: [number, number, number];
  scale: number;
  color: string;
}

function Island({ position, scale, color }: IslandProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  return (
    <group position={position} scale={scale}>
      {/* Main island body */}
      <mesh ref={meshRef} castShadow receiveShadow position={[0, 0, 0]}>
        <dodecahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color={color}
          roughness={0.7}
          metalness={0.1}
          flatShading
        />
      </mesh>

      {/* Grass tufts on top */}
      <mesh position={[0.3, 0.8, 0.2]} castShadow>
        <coneGeometry args={[0.08, 0.25, 6]} />
        <meshStandardMaterial color="#4CAF50" flatShading />
      </mesh>
      <mesh position={[-0.2, 0.8, -0.1]} castShadow>
        <coneGeometry args={[0.07, 0.22, 6]} />
        <meshStandardMaterial color="#66BB6A" flatShading />
      </mesh>
      <mesh position={[0.1, 0.85, -0.3]} castShadow>
        <coneGeometry args={[0.06, 0.2, 6]} />
        <meshStandardMaterial color="#43A047" flatShading />
      </mesh>

      {/* Bottom dirt/rock */}
      <mesh position={[0, -0.6, 0]} castShadow>
        <sphereGeometry args={[0.7, 8, 8]} />
        <meshStandardMaterial color="#8D6E63" roughness={0.9} flatShading />
      </mesh>
    </group>
  );
}

function FloatingRock({ position, scale }: { position: [number, number, number]; scale: number }) {
  const ref = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.getElapsedTime() * 0.3;
      ref.current.position.y = position[1] + Math.sin(clock.getElapsedTime() * 2) * 0.2;
    }
  });

  return (
    <Float speed={3} rotationIntensity={0.4} floatIntensity={0.6}>
      <group ref={ref} position={position} scale={scale}>
        <mesh castShadow>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#9E9E9E" roughness={0.8} flatShading />
        </mesh>
      </group>
    </Float>
  );
}
