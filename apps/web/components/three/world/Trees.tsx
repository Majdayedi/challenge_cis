'use client';

import { Float } from '@react-three/drei';
import * as THREE from 'three';

export function Trees() {
  return (
    <group>
      {/* Trees on main island */}
      <Tree position={[0.5, 1.2, 0.3]} scale={0.4} />
      <Tree position={[-0.6, 1.1, -0.2]} scale={0.35} />
      <Tree position={[0.2, 1.15, -0.5]} scale={0.3} />

      {/* Trees on side islands */}
      <Tree position={[4.3, 0.8, 2]} scale={0.25} />
      <Tree position={[-4.8, 0.5, -1]} scale={0.28} />
    </group>
  );
}

interface TreeProps {
  position: [number, number, number];
  scale: number;
}

function Tree({ position, scale }: TreeProps) {
  return (
    <Float speed={1} rotationIntensity={0.05} floatIntensity={0.1}>
      <group position={position} scale={scale}>
        {/* Tree trunk */}
        <mesh position={[0, 0, 0]} castShadow>
          <cylinderGeometry args={[0.1, 0.15, 0.8, 6]} />
          <meshStandardMaterial color="#795548" roughness={0.9} flatShading />
        </mesh>

        {/* Tree foliage - layered cones */}
        <mesh position={[0, 0.6, 0]} castShadow>
          <coneGeometry args={[0.5, 0.7, 6]} />
          <meshStandardMaterial color="#2E7D32" flatShading />
        </mesh>
        <mesh position={[0, 0.9, 0]} castShadow>
          <coneGeometry args={[0.4, 0.6, 6]} />
          <meshStandardMaterial color="#388E3C" flatShading />
        </mesh>
        <mesh position={[0, 1.15, 0]} castShadow>
          <coneGeometry args={[0.3, 0.5, 6]} />
          <meshStandardMaterial color="#43A047" flatShading />
        </mesh>
      </group>
    </Float>
  );
}
