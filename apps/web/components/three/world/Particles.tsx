'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ParticlesProps {
  count?: number;
}

export function Particles({ count = 100 }: ParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null);

  // Generate random positions for particles
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 30; // x
      pos[i * 3 + 1] = Math.random() * 20; // y
      pos[i * 3 + 2] = (Math.random() - 0.5) * 30; // z
    }
    return pos;
  }, [count]);

  // Animate particles floating
  useFrame(({ clock }) => {
    if (pointsRef.current) {
      const positions = pointsRef.current.geometry.attributes.position;
      const time = clock.getElapsedTime();

      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const x = positions.array[i3];
        const z = positions.array[i3 + 2];

        // Floating motion
        positions.array[i3 + 1] += Math.sin(time + x) * 0.002;

        // Wrap around
        if (positions.array[i3 + 1] > 20) {
          positions.array[i3 + 1] = 0;
        }
      }

      positions.needsUpdate = true;
      pointsRef.current.rotation.y = time * 0.05;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.15}
        color="#FFD700"
        transparent
        opacity={0.8}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
