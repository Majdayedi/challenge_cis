'use client';

import { useRef } from 'react';
import { Mesh } from 'three';
import { useFrame } from '@react-three/fiber';

export function Island() {
  const ref = useRef<Mesh>(null);

  // Gentle rotation animation
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
    }
  });

  // Placeholder geometry - replace with GLB later via useGLTF
  return (
    <group position={[0, 0, 0]}>
      {/* Main island body */}
      <mesh ref={ref} position={[0, 0.2, 0]} castShadow receiveShadow>
        <icosahedronGeometry args={[1.2, 1]} />
        <meshStandardMaterial roughness={0.8} metalness={0.1} color="#66d19e" />
      </mesh>

      {/* Floating decorative spheres */}
      <mesh position={[-0.8, 0.8, 0]} castShadow>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color="#ffd93d" emissive="#ffd93d" emissiveIntensity={0.3} />
      </mesh>

      <mesh position={[0.7, 0.6, 0.3]} castShadow>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial color="#ff6bcd" emissive="#ff6bcd" emissiveIntensity={0.3} />
      </mesh>

      <mesh position={[0.2, 1.0, -0.5]} castShadow>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial color="#6bcbff" emissive="#6bcbff" emissiveIntensity={0.3} />
      </mesh>
    </group>
  );
}
