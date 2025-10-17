'use client';

import { useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Stars, Environment, Cloud, Sky } from '@react-three/drei';
import { Suspense, useEffect } from 'react';
import * as THREE from 'three';
import { Robot } from '../characters/Robot';
import { SpeechBubble } from '../ui/SpeechBubble';
import { FloatingIslands } from '../world/FloatingIslands';
import { Ocean } from '../world/Ocean';
import { Particles } from '../world/Particles';
import { Boat } from '../world/Boat';

interface GameSceneProps {
  nodeId: string;
  robotEmotion?: 'happy' | 'thinking' | 'excited' | 'neutral';
  robotTalking?: boolean;
  robotDialogue?: string;
}

function CameraController({ nodeId }: { nodeId: string }) {
  const { camera } = useThree();
  const targetPosition = useRef(new THREE.Vector3(0, 3, 5));

  useEffect(() => {
    // Camera looks at centered robot
    const positions: Record<string, [number, number, number]> = {
      start: [0, 3, 5],
      careful: [0, 2.5, 4],
      friend: [0, 3, 5],
      home: [0, 2, 4],
      ending_brave: [0, 2, 4],
      ending_kind: [0, 2, 4],
    };

    const newPos = positions[nodeId] || [0, 3, 5];
    targetPosition.current.set(newPos[0], newPos[1], newPos[2]);
  }, [nodeId]);

  useFrame(() => {
    // Smooth camera transition - looking at centered robot
    camera.position.lerp(targetPosition.current, 0.05);
    camera.lookAt(0, 1, -3);
  });

  return null;
}

export default function GameScene({ nodeId, robotEmotion = 'happy', robotTalking = false, robotDialogue = '' }: GameSceneProps) {
  return (
    <Canvas shadows className="w-full h-full">
      {/* Dynamic Sky - soft pastel blue like reference */}
      <Sky
        distance={450000}
        sunPosition={[100, 20, 100]}
        inclination={0.5}
        azimuth={0.25}
      />
      <fog attach="fog" args={['#BAE6FD', 15, 60]} />

      {/* Dynamic Lighting */}
      <ambientLight intensity={0.4} />
      <directionalLight
        position={[10, 10, 5]}
        intensity={1.5}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <hemisphereLight args={['#87CEEB', '#E0F6FF', 0.6]} />
      
      {/* Spotlight on robot - centered */}
      <spotLight
        position={[0, 6, 0]}
        angle={0.4}
        penumbra={0.5}
        intensity={1.2}
        castShadow
        target-position={[0, 1, -3]}
      />

      <Suspense fallback={null}>
        <CameraController nodeId={nodeId} />

        {/* World Elements */}
        <FloatingIslands />
        <Ocean />
        <Particles count={80} />

        {/* Boat with Robot - CENTERED in front of camera! */}
        <Boat position={[0, 0.5, -3]} />

        {/* Robot Companion - BIGGER and CENTERED, standing on the boat */}
        <group position={[0, 1.3, -3]}>
          <Robot 
            position={[0, 0, 0]} 
            scale={1.2}
            emotion={robotEmotion}
            isTalking={robotTalking}
          />
          {/* Speech Bubble when talking */}
          {robotDialogue && robotTalking && (
            <SpeechBubble 
              text={robotDialogue}
              position={[0, 1.8, 0]}
              visible={true}
            />
          )}
        </group>

        {/* Clouds */}
        <Cloud opacity={0.3} speed={0.1} position={[8, 6, -5]} />
        <Cloud opacity={0.25} speed={0.12} position={[-10, 7, -8]} />

        {/* Stars */}
        <Stars
          radius={100}
          depth={50}
          count={3000}
          factor={2}
          saturation={0.2}
          fade
          speed={0.5}
        />

        <Environment preset="sunset" />
      </Suspense>

      {/* Limited camera controls */}
      <OrbitControls 
        enabled={true}
        enablePan={false}
        enableZoom={false}
        maxPolarAngle={Math.PI / 2.2}
        minPolarAngle={Math.PI / 4}
        autoRotate={false}
      />
    </Canvas>
  );
}
