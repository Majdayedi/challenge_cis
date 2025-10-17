'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import {
  Float,
  OrbitControls,
  Stars,
  Environment,
  Cloud,
  Sky,
  PerspectiveCamera,
  useTexture,
} from '@react-three/drei';
import { Suspense, useRef } from 'react';
import * as THREE from 'three';
import { FloatingIslands } from './world/FloatingIslands';
import { Ocean } from './world/Ocean';
import { Particles } from './world/Particles';
import { Trees } from './world/Trees';

function CameraRig() {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);

  useFrame(({ clock }) => {
    if (cameraRef.current) {
      // Gentle circular camera movement
      const t = clock.getElapsedTime() * 0.15;
      cameraRef.current.position.x = Math.sin(t) * 8;
      cameraRef.current.position.z = Math.cos(t) * 8;
      cameraRef.current.position.y = 3 + Math.sin(t * 0.5) * 0.5;
      cameraRef.current.lookAt(0, 1, 0);
    }
  });

  return <PerspectiveCamera ref={cameraRef} makeDefault position={[8, 3, 8]} fov={60} />;
}

export default function Scene() {
  return (
    <Canvas shadows className="w-full h-full">
      {/* Sky and Background */}
      <Sky
        distance={450000}
        sunPosition={[100, 20, 100]}
        inclination={0.6}
        azimuth={0.25}
        rayleigh={0.5}
      />
      <fog attach="fog" args={['#87CEEB', 10, 50]} />

      {/* Lighting */}
      <ambientLight intensity={0.4} />
      <directionalLight
        position={[10, 10, 5]}
        intensity={1.5}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={50}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      <hemisphereLight args={['#87CEEB', '#E0F6FF', 0.6]} />

      <Suspense fallback={null}>
        <CameraRig />

        {/* Main World Elements */}
        <FloatingIslands />
        <Ocean />
        <Trees />
        <Particles count={100} />

        {/* Clouds */}
        <Cloud opacity={0.3} speed={0.2} position={[5, 8, -5]} />
        <Cloud opacity={0.25} speed={0.15} position={[-8, 6, -3]} />
        <Cloud opacity={0.3} speed={0.25} position={[0, 10, -8]} />
        <Cloud opacity={0.2} speed={0.1} position={[-5, 7, 5]} />

        {/* Stars for nighttime feel */}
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

      {/* Interactive Controls */}
      <OrbitControls
        enablePan={false}
        enableZoom={true}
        minDistance={5}
        maxDistance={20}
        maxPolarAngle={Math.PI / 2.2}
        autoRotate={false}
      />
    </Canvas>
  );
}
