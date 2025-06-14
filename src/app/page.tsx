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
          <Physics gravity={[0, -5, 0]} debug>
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
              maxDistance={10}
              minDistance={2}
              enableDamping={false}
            /> */}

            {/* Chase Camera */}
            <ChaseCamera target={carPhysicsRef} />

            {/* Ground */}
            <PlaneGround />

            {/* 3D Model */}
            <Car
              path="/3d-model/car.glb"
              carPhysicsRef={carPhysicsRef}
              speed={12}
              maxSteerAngle={Math.PI / 6}
            />

            <HangingText />
            {/* 3D Model */}
          </Physics>
        </Suspense>
      </Canvas>
      <div className="fixed top-1/4 left-10 max-w-md text-white z-50 pointer-events-none bg-slate-900">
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
