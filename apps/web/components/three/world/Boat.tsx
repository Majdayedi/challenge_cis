'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface BoatProps {
  position?: [number, number, number];
}

export function Boat({ position = [0, 0, 0] }: BoatProps) {
  const boatRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    // Gentle bobbing on water
    if (boatRef.current) {
      boatRef.current.position.y = position[1] + Math.sin(t * 0.8) * 0.08;
      boatRef.current.rotation.z = Math.sin(t * 0.6) * 0.03;
      boatRef.current.rotation.x = Math.cos(t * 0.5) * 0.02;
    }
  });

  return (
    <group ref={boatRef} position={position}>
      {/* Main boat hull - yellow/golden color */}
      <mesh castShadow position={[0, 0, 0]}>
        <boxGeometry args={[1.8, 0.4, 1.2]} />
        <meshStandardMaterial color="#fbbf24" roughness={0.6} />
      </mesh>

      {/* Boat bottom - rounded */}
      <mesh castShadow position={[0, -0.3, 0]}>
        <cylinderGeometry args={[0.9, 0.8, 0.2, 32]} />
        <meshStandardMaterial color="#f59e0b" roughness={0.7} />
      </mesh>

      {/* Boat sides - white railings */}
      <mesh castShadow position={[-0.85, 0.3, 0]} rotation={[0, 0, 0.1]}>
        <boxGeometry args={[0.08, 0.5, 1.1]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.5} />
      </mesh>
      <mesh castShadow position={[0.85, 0.3, 0]} rotation={[0, 0, -0.1]}>
        <boxGeometry args={[0.08, 0.5, 1.1]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.5} />
      </mesh>

      {/* Front and back railings */}
      <mesh castShadow position={[0, 0.3, -0.55]}>
        <boxGeometry args={[1.6, 0.5, 0.08]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.5} />
      </mesh>
      <mesh castShadow position={[0, 0.3, 0.55]}>
        <boxGeometry args={[1.6, 0.5, 0.08]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.5} />
      </mesh>

      {/* Deck - white platform on top */}
      <mesh castShadow position={[0, 0.21, 0]}>
        <boxGeometry args={[1.6, 0.08, 1.0]} />
        <meshStandardMaterial color="#ffffff" roughness={0.6} />
      </mesh>

      {/* Control post/mast - white cylinder with yellow flag */}
      <mesh castShadow position={[0.6, 0.7, 0.3]}>
        <cylinderGeometry args={[0.06, 0.08, 1.0, 16]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.5} />
      </mesh>

      {/* Flag - yellow triangular flag */}
      <mesh position={[0.7, 1.15, 0.3]} rotation={[0, 0, -Math.PI / 2]}>
        <coneGeometry args={[0.25, 0.4, 3]} />
        <meshStandardMaterial color="#fbbf24" roughness={0.6} />
      </mesh>

      {/* Control box - small white/cream box */}
      <mesh castShadow position={[0.6, 0.5, 0.3]}>
        <boxGeometry args={[0.35, 0.4, 0.35]} />
        <meshStandardMaterial color="#fef3c7" roughness={0.6} />
      </mesh>

      {/* Steering wheel or detail */}
      <mesh position={[0.6, 0.65, 0.45]}>
        <torusGeometry args={[0.08, 0.02, 16, 32]} />
        <meshStandardMaterial color="#64748b" roughness={0.4} metalness={0.6} />
      </mesh>

      {/* Shadow under boat */}
      <mesh position={[0, -0.5, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[1.2, 32]} />
        <meshBasicMaterial color="#000000" opacity={0.15} transparent />
      </mesh>
    </group>
  );
}
