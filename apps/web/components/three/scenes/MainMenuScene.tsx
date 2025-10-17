'use client';

import { useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Stars, Environment, Cloud, Sky, PerspectiveCamera } from '@react-three/drei';
import { Suspense } from 'react';
import * as THREE from 'three';
import { Robot } from '../characters/Robot';
import { SpeechBubble } from '../ui/SpeechBubble';
import { FloatingIslands } from '../world/FloatingIslands';
import { Ocean } from '../world/Ocean';

interface MainMenuSceneProps {
  isTransitioning: boolean;
}

function CameraController({ isTransitioning }: { isTransitioning: boolean }) {
  const { camera } = useThree();
  const targetPosition = useRef(new THREE.Vector3(0, 2, 8));
  const targetLookAt = useRef(new THREE.Vector3(0, 1, 0));

  useEffect(() => {
    if (isTransitioning) {
      // Dramatic zoom-in transition
      targetPosition.current.set(0, 1.5, 3);
      targetLookAt.current.set(0, 1, 0);
    }
  }, [isTransitioning]);

  useFrame(({ clock }) => {
    if (!isTransitioning) {
      // Gentle circular camera movement in menu
      const t = clock.getElapsedTime() * 0.1;
      camera.position.x = Math.sin(t) * 8;
      camera.position.z = Math.cos(t) * 8;
      camera.position.y = 3;
      camera.lookAt(0, 1, 0);
    } else {
      // Smooth transition to game view
      camera.position.lerp(targetPosition.current, 0.02);
      const currentLookAt = new THREE.Vector3();
      camera.getWorldDirection(currentLookAt);
      currentLookAt.lerp(targetLookAt.current, 0.02);
      camera.lookAt(targetLookAt.current);
    }
  });

  return null;
}

export default function MainMenuScene({ isTransitioning }: MainMenuSceneProps) {
  return (
    <Canvas shadows className="w-full h-full">
      {/* Sky */}
      <Sky
        distance={450000}
        sunPosition={[100, 20, 100]}
        inclination={0.6}
        azimuth={0.25}
      />
      <fog attach="fog" args={['#87CEEB', 15, 60]} />

      {/* Lighting */}
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[10, 10, 5]}
        intensity={1.8}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <hemisphereLight args={['#87CEEB', '#E0F6FF', 0.7]} />
      
      {/* Spotlight on robot */}
      <spotLight
        position={[0, 8, 2]}
        angle={0.3}
        penumbra={0.5}
        intensity={1.5}
        castShadow
        target-position={[0, 0, 0]}
      />

      <Suspense fallback={null}>
        <CameraController isTransitioning={isTransitioning} />

        {/* Main World */}
        <FloatingIslands />
        <Ocean />

        {/* Robot Companion - center stage */}
        <group position={[0, 1.2, 0]}>
          <Robot 
            position={[0, 0, 0]} 
            scale={1.2} 
            emotion="happy"
            isTalking={!isTransitioning}
          />
          <SpeechBubble
            text="Welcome, brave adventurer! Ready to embark on an epic quest?"
            visible={!isTransitioning}
            position={[0, 2.2, 0]}
          />
        </group>

        {/* Floating magical orbs around */}
        <MagicalOrbs />

        {/* Clouds */}
        <Cloud opacity={0.4} speed={0.1} position={[8, 6, -5]} />
        <Cloud opacity={0.3} speed={0.15} position={[-10, 8, -8]} />
        <Cloud opacity={0.35} speed={0.12} position={[0, 10, -12]} />

        {/* Stars */}
        <Stars
          radius={100}
          depth={50}
          count={4000}
          factor={3}
          saturation={0.3}
          fade
          speed={0.5}
        />

        <Environment preset="sunset" />
      </Suspense>

      {/* Camera controls disabled for cinematic experience */}
      <OrbitControls 
        enabled={false}
      />
    </Canvas>
  );
}

function MagicalOrbs() {
  const orbPositions: [number, number, number][] = [
    [3, 2, -2],
    [-3, 3, -1],
    [2, 4, -3],
    [-2, 2.5, -2.5],
    [4, 3.5, -4],
  ];

  return (
    <group>
      {orbPositions.map((pos, idx) => (
        <FloatingOrb key={idx} position={pos} delay={idx * 0.5} />
      ))}
    </group>
  );
}

function FloatingOrb({ position, delay }: { position: [number, number, number]; delay: number }) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (ref.current) {
      const t = clock.getElapsedTime() + delay;
      ref.current.position.y = position[1] + Math.sin(t * 2) * 0.3;
      ref.current.rotation.y = t * 0.5;
      ref.current.rotation.x = t * 0.3;
    }
  });

  const colors = ['#FFD700', '#FF69B4', '#00CED1', '#9370DB', '#FF6347'];
  const color = colors[Math.floor(delay * 2) % colors.length];

  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[0.15, 16, 16]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.8}
        roughness={0.2}
        metalness={0.8}
      />
      <pointLight color={color} intensity={0.5} distance={2} />
    </mesh>
  );
}
