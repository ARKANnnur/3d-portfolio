'use client';
import { Canvas } from '@react-three/fiber';
import {
  // Environment,
  AdaptiveDpr,
  AdaptiveEvents,
  Loader,
  // Stats,
  useProgress,
  // OrbitControls,
} from '@react-three/drei';
import { Physics } from '@react-three/rapier';
// import { Perf } from 'r3f-perf';
import { Suspense, useEffect, useRef, useState } from 'react';

import { Car } from '@/feature/models/Car';
import { ChaseCamera } from '@/feature/effect/Chase-camera';
import PlaneGround from '@/feature/map/Plane-ground';
import { HangingText } from '@/feature/animations/Hanging-text';
import MapGeo from '@/feature/map/Map-geo';
import Projects from '@/feature/map/Projects';
import Introduction from '@/components/Introduction';
import CarFlashlight from '@/feature/effect/Car-light';
import DustParticles from '@/feature/effect/Dust-particle';
import { BackgroundMusic, CarDrive } from '@/feature/effect/Sound-effects';

const creative = [
  {
    char: 'C',
    position: { x: -7, y: 15, z: 20 },
    rotation: { x: 0, y: 0, z: 0 },
  },
  {
    char: 'R',
    position: { x: -5, y: 15, z: 20 },
    rotation: { x: 0, y: 0, z: 0 },
  },
  {
    char: 'E',
    position: { x: -3, y: 15, z: 20 },
    rotation: { x: 0, y: 0, z: 0 },
  },
  {
    char: 'A',
    position: { x: -1, y: 15, z: 20 },
    rotation: { x: 0, y: 0, z: 0 },
  },
  {
    char: 'T',
    position: { x: 1, y: 15, z: 20 },
    rotation: { x: 0, y: 0, z: 0 },
  },
  {
    char: 'I',
    position: { x: 3, y: 15, z: 20 },
    rotation: { x: 0, y: 0, z: 0 },
  },
  {
    char: 'V',
    position: { x: 4, y: 15, z: 20 },
    rotation: { x: 0, y: 0, z: 0 },
    bottomPosition: 'bottom',
  },
  {
    char: 'E',
    position: { x: 6, y: 15, z: 20 },
    rotation: { x: 0, y: 0, z: 0 },
  },
];

const unique = [
  {
    char: 'U',
    position: { x: -8, y: 15, z: 14 },
    rotation: { x: 0, y: 60, z: 0 },
    bottomPosition: 'bottom',
  },
  {
    char: 'N',
    position: { x: -8, y: 15, z: 12 },
    rotation: { x: 0, y: 60, z: 0 },
  },
  {
    char: 'I',
    position: { x: -8, y: 15, z: 10 },
    rotation: { x: 0, y: 60, z: 0 },
  },
  {
    char: 'Q',
    position: { x: -8, y: 15, z: 8 },
    rotation: { x: 0, y: 60, z: 0 },
  },
  {
    char: 'U',
    position: { x: -8, y: 15, z: 6 },
    rotation: { x: 0, y: 60, z: 0 },
    bottomPosition: 'bottom',
  },
  {
    char: 'E',
    position: { x: -8, y: 15, z: 4 },
    rotation: { x: 0, y: 60, z: 0 },
  },
];

const creativeRotation = { x: 0, y: 0, z: 0 }; // Default rotation for hanging text

export default function Home() {
  const { progress, active } = useProgress();
  const carPhysicsRef = useRef(null);
  const [isDark, setIsDark] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (progress === 100 && !active) {
      setIsLoaded(true);
    }
  }, [progress, active]);

  return (
    <div className="max-w-dvw max-h-dvh relative">
      <div className="w-full h-dvh">
        <Canvas
          camera={{ fov: 55 }}
          fallback={<div>Sorry no WebGL supported!</div>}
          dpr={[1, 2]} // Limit max pixel ratio to 2
          performance={{ min: 0.5 }} // Allow frame rate to drop to 30 FPS before taking action
          gl={{ powerPreference: 'high-performance' }}
        >
          <Suspense fallback={null}>
            {/* <Stats />
            <Perf position="top-left" /> */}
            <Physics gravity={[0, -5, 0]} interpolate>
              {/* Performance Optimizations */}
              <AdaptiveDpr pixelated />
              <AdaptiveEvents />

              {/* Environment and Controls */}
              {/* <Environment preset="warehouse" /> */}
              <color
                attach="background"
                args={[isDark ? '#0a0a0a' : '#f0f0f0']}
              />
              <ambientLight intensity={isDark ? 0.1 : 0.3} />
              {isDark ? (
                <directionalLight
                  castShadow
                  position={[5, 10, 5]}
                  intensity={0.3}
                  shadow-mapSize-width={512}
                  shadow-mapSize-height={512}
                />
              ) : (
                <directionalLight
                  intensity={3}
                  position={[5, 15, 10]}
                  castShadow
                  shadow-mapSize-width={512}
                  shadow-mapSize-height={512}
                />
              )}
              {/* 🔹 Kabut / Fog */}
              {isDark && <fog attach="fog" args={['#0a0a0a', 10, 40]} />}

              {/* sfx */}
              {isLoaded && (
                <>
                  <BackgroundMusic
                    sfx={isDark ? 'forest-night.mp3' : 'forest-morning.mp3'}
                  />
                  <CarDrive />
                </>
              )}

              {/* Chase Camera */}
              <ChaseCamera target={carPhysicsRef} />

              {/* Ground */}
              <PlaneGround />

              {/* 3D Model */}
              <Car
                path="/3d-model/player/car.glb"
                carPhysicsRef={carPhysicsRef}
                speed={6}
                maxSteerAngle={Math.PI / 6}
              />
              {isDark && <CarFlashlight target={carPhysicsRef} />}
              {isLoaded && <DustParticles target={carPhysicsRef} />}

              {/* Hanging Text */}
              {creative.map((item, index) => (
                <HangingText
                  key={index}
                  char={item.char}
                  carPosition={carPhysicsRef}
                  position={item.position}
                  rotation={creativeRotation}
                  bottomPosition={
                    item.bottomPosition
                      ? (item.bottomPosition as 'bottom' | 'top')
                      : 'top'
                  }
                  trigger={32}
                />
              ))}
              {unique.map((item, index) => (
                <HangingText
                  key={index}
                  char={item.char}
                  carPosition={carPhysicsRef}
                  position={item.position}
                  rotation={item.rotation}
                  bottomPosition={
                    item.bottomPosition
                      ? (item.bottomPosition as 'bottom' | 'top')
                      : 'top'
                  }
                  trigger={20}
                />
              ))}

              <Projects />
              <MapGeo isDark={isDark} />
              {/* 3D Model */}
            </Physics>
          </Suspense>
        </Canvas>
        <Loader
          containerStyles={{ zIndex: 99999999 }}
          innerStyles={{
            width: '200px',
            height: '1rem',
            background: '#fff',
          }}
          barStyles={{
            background: '#FFFF00',
            height: '1rem',
          }}
          dataStyles={{
            color: '#FFFF00',
            fontSize: '1.5rem',
            fontWeight: 'bold',
            fontFamily: 'font-space',
          }}
        />
        {isLoaded && <Introduction setIsDark={setIsDark} isDark={isDark} />}
      </div>
    </div>
  );
}
