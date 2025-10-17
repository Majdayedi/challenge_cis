'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function Ocean() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      const time = clock.getElapsedTime();
      // Animate water with vertex displacement
      const position = meshRef.current.geometry.attributes.position;
      for (let i = 0; i < position.count; i++) {
        const x = position.getX(i);
        const y = position.getY(i);
        const wave1 = Math.sin(x * 0.5 + time) * 0.1;
        const wave2 = Math.sin(y * 0.3 + time * 1.3) * 0.08;
        position.setZ(i, wave1 + wave2);
      }
      position.needsUpdate = true;
    }
  });

  return (
    <mesh
      ref={meshRef}
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, -3, 0]}
      receiveShadow
    >
      <planeGeometry args={[100, 100, 50, 50]} />
      <meshStandardMaterial
        color="#7DD3FC"
        transparent
        opacity={0.85}
        roughness={0.3}
        metalness={0.2}
        flatShading
      />
    </mesh>
  );
}
