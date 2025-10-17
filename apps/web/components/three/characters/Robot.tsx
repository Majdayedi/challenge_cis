'use client';

import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshWobbleMaterial, Sphere } from '@react-three/drei';
import * as THREE from 'three';

interface RobotProps {
  position?: [number, number, number];
  scale?: number;
  emotion?: 'happy' | 'thinking' | 'excited' | 'neutral';
  isTalking?: boolean;
}

export function Robot({ 
  position = [0, 0, 0], 
  scale = 1, 
  emotion = 'neutral',
  isTalking = false 
}: RobotProps) {
  const groupRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Mesh>(null);
  const leftEyeRef = useRef<THREE.Mesh>(null);
  const rightEyeRef = useRef<THREE.Mesh>(null);
  const antennaRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    // Gentle bobbing animation
    if (groupRef.current) {
      groupRef.current.position.y = position[1] + Math.sin(t * 2) * 0.05;
    }

    // Head wobble when talking
    if (headRef.current && isTalking) {
      headRef.current.rotation.y = Math.sin(t * 10) * 0.1;
      headRef.current.rotation.z = Math.sin(t * 8) * 0.05;
    }

    // Eye blink
    if (leftEyeRef.current && rightEyeRef.current) {
      const blinkCycle = Math.sin(t * 3);
      if (blinkCycle > 0.95) {
        leftEyeRef.current.scale.y = 0.1;
        rightEyeRef.current.scale.y = 0.1;
      } else {
        leftEyeRef.current.scale.y = 1;
        rightEyeRef.current.scale.y = 1;
      }
    }

    // Antenna rotation
    if (antennaRef.current) {
      antennaRef.current.rotation.z = Math.sin(t * 2) * 0.2;
    }
  });

  // Emotion-based colors
  const colors = {
    happy: '#4CAF50',
    thinking: '#2196F3',
    excited: '#FF9800',
    neutral: '#00BCD4',
  };

  const bodyColor = colors[emotion];

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
      <group ref={groupRef} position={position} scale={scale}>
        {/* Body - Rounded capsule like the coastal character */}
        <mesh castShadow position={[0, 0, 0]}>
          <capsuleGeometry args={[0.35, 0.7, 16, 32]} />
          <meshStandardMaterial 
            color="#06b6d4"
            roughness={0.6} 
            metalness={0.1}
          />
        </mesh>

        {/* Head - Large rounded sphere with purple color */}
        <mesh ref={headRef} castShadow position={[0, 0.85, 0]}>
          <sphereGeometry args={[0.42, 32, 32]} />
          <meshStandardMaterial 
            color="#7c3aed"
            roughness={0.6} 
            metalness={0.1}
          />
        </mesh>

        {/* Face - Lighter purple circular face plate */}
        <mesh position={[0, 0.85, 0.38]}>
          <circleGeometry args={[0.32, 32]} />
          <meshStandardMaterial 
            color="#a78bfa"
            roughness={0.4}
          />
        </mesh>

        {/* Eyes - Cute closed/happy eyes */}
        <mesh ref={leftEyeRef} position={[-0.12, 0.92, 0.39]} rotation={[0, 0, Math.PI / 2]}>
          <capsuleGeometry args={[0.035, 0.1, 8, 16]} />
          <meshStandardMaterial color="#1e1b4b" />
        </mesh>
        <mesh ref={rightEyeRef} position={[0.12, 0.92, 0.39]} rotation={[0, 0, Math.PI / 2]}>
          <capsuleGeometry args={[0.035, 0.1, 8, 16]} />
          <meshStandardMaterial color="#1e1b4b" />
        </mesh>

        {/* Nose - Small round nose */}
        <mesh position={[0, 0.8, 0.41]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshStandardMaterial color="#1e1b4b" />
        </mesh>

        {/* Antenna - Small cute antenna */}
        <group ref={antennaRef} position={[0, 1.27, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.025, 0.025, 0.12]} />
            <meshStandardMaterial color="#7c3aed" />
          </mesh>
          <mesh castShadow position={[0, 0.1, 0]}>
            <sphereGeometry args={[0.055, 16, 16]} />
            <meshStandardMaterial 
              color="#fbbf24" 
              emissive="#fbbf24" 
              emissiveIntensity={0.6}
            />
          </mesh>
        </group>

        {/* Arms - Rounded cyan arms */}
        <mesh castShadow position={[-0.45, 0.05, 0]} rotation={[0, 0, 0.4]}>
          <capsuleGeometry args={[0.075, 0.55, 8, 16]} />
          <meshStandardMaterial color="#0891b2" roughness={0.6} />
        </mesh>
        <mesh castShadow position={[0.45, 0.05, 0]} rotation={[0, 0, -0.4]}>
          <capsuleGeometry args={[0.075, 0.55, 8, 16]} />
          <meshStandardMaterial color="#0891b2" roughness={0.6} />
        </mesh>

        {/* Legs - Shorter rounded legs */}
        <mesh castShadow position={[-0.16, -0.6, 0]}>
          <capsuleGeometry args={[0.09, 0.35, 8, 16]} />
          <meshStandardMaterial color="#0e7490" roughness={0.6} />
        </mesh>
        <mesh castShadow position={[0.16, -0.6, 0]}>
          <capsuleGeometry args={[0.09, 0.35, 8, 16]} />
          <meshStandardMaterial color="#0e7490" roughness={0.6} />
        </mesh>

        {/* Feet - Cyan boots like reference character */}
        <mesh castShadow position={[-0.16, -0.82, 0.04]}>
          <boxGeometry args={[0.14, 0.1, 0.22]} />
          <meshStandardMaterial color="#06b6d4" roughness={0.7} />
        </mesh>
        <mesh castShadow position={[0.16, -0.82, 0.04]}>
          <boxGeometry args={[0.14, 0.1, 0.22]} />
          <meshStandardMaterial color="#06b6d4" roughness={0.7} />
        </mesh>

        {/* Belt/waist detail */}
        <mesh position={[0, -0.25, 0]}>
          <torusGeometry args={[0.36, 0.06, 16, 32]} />
          <meshStandardMaterial color="#a78bfa" roughness={0.5} />
        </mesh>

        {/* Soft point light */}
        <pointLight 
          color="#a78bfa" 
          intensity={isTalking ? 0.8 : 0.4} 
          distance={4} 
          position={[0, 0.85, 0.5]}
        />
      </group>
    </Float>
  );
}
