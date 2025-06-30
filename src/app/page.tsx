'use client';
import { Canvas } from '@react-three/fiber';
import {
  Environment,
  AdaptiveDpr,
  AdaptiveEvents,
  Stats,
  // OrbitControls,
} from '@react-three/drei';
import { Physics } from '@react-three/rapier';
import { Suspense, useRef } from 'react';
import { Car } from '@/components/Car';
import { ChaseCamera } from '@/components/Chase-camera';
// import Hello from '@/components/Hello';
import PlaneGround from '@/components/Plane-ground';
import { HangingText } from '@/components/Hanging-text';
import MapGeo from '@/components/Map-geo';
import Projects from '@/components/Projects';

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
  const carPhysicsRef = useRef(null);

  return (
    <div className="w-full h-screen">
      <Canvas
        camera={{ fov: 55 }}
        fallback={<div>Sorry no WebGL supported!</div>}
        dpr={[1, 2]} // Limit max pixel ratio to 2
        performance={{ min: 0.5 }} // Allow frame rate to drop to 30 FPS before taking action
        gl={{ powerPreference: 'high-performance' }}
      >
        <Suspense fallback={null}>
          <Stats />
          <Physics gravity={[0, -5, 0]} debug interpolate>
            <color attach="background" args={['#f0f0f0']} />

            {/* Lighting - Optimized */}
            <ambientLight intensity={0.5} />

            {/* Performance Optimizations */}
            <AdaptiveDpr pixelated />
            <AdaptiveEvents />

            {/* Environment and Controls */}
            <Environment preset="warehouse" />
            {/* <OrbitControls
              enableZoom={true}
              maxDistance={1000}
              minDistance={2}
              enableDamping={false}
              target={[0, 0, 50]}
            /> */}

            {/* Chase Camera */}
            <ChaseCamera target={carPhysicsRef} />

            {/* Ground */}
            <PlaneGround />

            {/* 3D Model */}
            <Car
              path="/3d-model/player/car.glb"
              carPhysicsRef={carPhysicsRef}
              speed={8}
              maxSteerAngle={Math.PI / 6}
            />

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

            {/* Additional Hanging Text Example */}
            {/* <HangingText
              char="A"
              carPosition={carPhysicsRef}
              position={{ x: 0, y: 15, z: 20 }}
              rotation={{ x: 0, y: 0, z: 0 }}
            /> */}
            <Projects />
            <MapGeo />
            {/* 3D Model */}
          </Physics>
        </Suspense>
      </Canvas>
      <div className="fixed top-1/4 left-10 max-w-md text-white z-50 pointer-events-none bg-slate-900 hidden">
        <h1 className="text-3xl font-bold leading-snug mb-4">
          Hai, saya <span className="text-yellow-400">[Nama Anda]</span>.
        </h1>
        <p className="text-lg leading-relaxed text-gray-200">
          Seorang freelance front-end developer yang terobsesi dengan perpaduan
          antara <span className="text-pink-400">kode</span> dan{' '}
          <span className="text-blue-300">seni</span>. Saya menciptakan{' '}
          <span className="text-emerald-300">company profile imersif</span>{' '}
          dengan desain unik, animasi yang hidup, dan interaksi 3D agar brand
          Anda <span>tidak hanya dilihat, tapi dirasakan</span>.
        </p>
      </div>
    </div>
  );
}
