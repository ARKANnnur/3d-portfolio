'use client';
import * as THREE from 'three';
import { useMemo, useState } from 'react';
import { useLoader } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import Icon from '../../components/Icon';
import Link from 'next/link';
import { CuboidCollider, RigidBody } from '@react-three/rapier';

export default function Projects() {
  return (
    <>
      <Billboard
        image="/projects/pizza.png"
        position={[-45, 0, 10]}
        color="#F9DC5C"
        title="Best Pizza"
        text="Enjoy the sensation of true deliciousness with the best pizza in
              town. Made from selected fresh ingredients, every pizza at Best
              Pizza is prepared with love and care to provide an unforgettable
              culinary experience."
        linkProject="https://best-pizza-mocha.vercel.app/"
        linkGithub="https://github.com/ARKANnnur/best-pizza"
        variant={1}
      />
      <Billboard
        image="/projects/movie.png"
        position={[-45, 0, 0]}
        color="#FF47E6"
        title="Movies"
        text="Welcome to Movie & Series Explorer — your place to search, discover, and bookmark your favorite movies and TV series! 🚀"
        linkProject="https://movies-pi-jet.vercel.app/"
        linkGithub="https://github.com/ARKANnnur/movies"
        variant={2}
      />
      <Billboard
        image="/projects/bogor-cabin.png"
        position={[-45, 0, -10]}
        color="#00FF99"
        title="Bogor Cabin"
        text="Bogor cabin website for a cabin accommodation in the city of Bogor with stunning natural beauty to relieve stress from life."
        linkProject="https://bogor-cabin.vercel.app/"
        linkGithub="https://github.com/ARKANnnur/bogor-cabin"
        variant={4}
      />
      <Billboard
        image="/projects/hit-me-up.png"
        position={[-30, 0, 0]}
        color="#e2e8f0"
        title="Hit Me Up"
        text="A conversational AI interface wrapped in a vintage UI aesthetic — pixel borders, old-school fonts, and the charm of early digital design."
        linkProject="https://hit-me-up-blue.vercel.app/"
        linkGithub="https://github.com/ARKANnnur/hit-me-up"
        variant={5}
      />
      <Billboard
        image="/projects/bogor-dashboard.png"
        position={[-30, 0, -10]}
        color="#ED4D6E"
        title="Bogor Cabin Dashboard"
        text="Manage Bogor Cabin data by adding, deleting, editing or viewing expenses, daily and monthly activities and also making the system easier to use and efficient."
        linkProject="https://bogor-cabin-dashboard.vercel.app/"
        linkGithub="https://github.com/ARKANnnur/bogor-cabin-dashboard"
        variant={6}
      />
    </>
  );
}

function Billboard({
  position = [-30, 0, 10],
  color = '',
  title = '',
  text = '',
  linkProject = '',
  linkGithub = '',
  image = '',
  variant = 1,
}: {
  position: [number, number, number];
  color: string;
  title: string;
  text: string;
  linkProject: string;
  linkGithub: string;
  image: string;
  variant?: number;
}) {
  const [showInformation, setShowInformation] = useState(false);
  // Load image sebagai tekstur
  const texture = useLoader(THREE.TextureLoader, image);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(1, 1);
  texture.needsUpdate = true;

  // Geometri & Material
  const { boardGeo, poleGeo } = useMemo(() => {
    const boardGeo = new THREE.BoxGeometry(0.4, 4, 8); // vertical board
    const poleGeo = new THREE.BoxGeometry(0.2, 1.5, 0.4);
    return { boardGeo, poleGeo };
  }, []);

  // Material dengan texture
  const boardMat = useMemo(() => {
    const mat = new THREE.MeshStandardMaterial({ map: texture });
    return mat;
  }, [texture]);

  const poleMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#888' }),
    []
  );

  const getVariantStyles = () => {
    switch (variant) {
      case 1: // Low Poly Angular Style
        return {
          container: `bg-slate-900 p-5 border-4 shadow-[inset_0_0_30px_rgba(0,0,0,0.8)] text-white w-[20rem] h-[15rem] select-none overflow-y-auto custom-scroll z-0 transform -skew-x-2 relative`,
          title: `text-2xl font-bold font-bungee transform skew-x-2 bg-gradient-to-r from-transparent via-white/5 to-transparent px-2 py-1 -skew-x-1`,
          text: `transform skew-x-2 leading-relaxed`,
          buttonContainer: `flex gap-x-2 mt-2 transform skew-x-2`,
        };

      case 2: // Crystalline/Faceted Style
        return {
          container: `bg-slate-900 p-5 border-l-8 border-t-2 border-r-2 border-b-2 shadow-[inset_0_0_30px_rgba(0,0,0,0.8)] text-white w-[20rem] h-[15rem] select-none overflow-y-auto custom-scroll z-0 relative`,
          title: `text-2xl font-bold font-bungee border-l-4 pl-3 py-1 bg-gradient-to-r from-white/10 to-transparent clip-path-polygon`,
          text: `border-l-2 border-white/20 pl-3 leading-relaxed`,
          buttonContainer: `flex gap-x-2 mt-2 border-l-2 border-white/20 pl-3`,
        };

      case 4: // Edgy Tech Style
        return {
          container: `bg-slate-900 p-5 border-4 shadow-[inset_0_0_30px_rgba(0,0,0,0.8),0_0_20px_rgba(0,0,0,0.5)] text-white w-[20rem] h-[15rem] select-none overflow-y-auto custom-scroll z-0 transform -skew-y-1 relative`,
          title: `text-2xl font-black font-bungee transform skew-y-1 bg-black/30 px-2 py-1 shadow-lg`,
          text: `transform skew-y-1 leading-relaxed font-medium`,
          buttonContainer: `flex gap-x-2 mt-2 transform skew-y-1`,
        };

      case 5: // Hexagonal Grid Style
        return {
          container: `bg-slate-900 p-5 border-4 shadow-[inset_0_0_30px_rgba(0,0,0,0.8)] text-white w-[20rem] h-[15rem] select-none overflow-y-auto custom-scroll z-0 relative hex-clip-path`,
          title: `text-2xl font-bold font-bungee bg-gradient-to-r from-transparent via-white/10 to-transparent px-3 py-1 relative hex-title`,
          text: `leading-relaxed px-2`,
          buttonContainer: `flex gap-x-2 mt-2 px-2`,
        };

      case 6: // Diagonal Cut Style
        return {
          container: `bg-slate-900 p-5 border-4 shadow-[inset_0_0_30px_rgba(0,0,0,0.8)] text-white w-[20rem] h-[15rem] select-none overflow-y-auto custom-scroll z-0 relative diagonal-cut`,
          title: `text-2xl font-bold font-bungee bg-gradient-to-br from-white/10 to-transparent px-3 py-2 -ml-2 diagonal-title`,
          text: `leading-relaxed px-1`,
          buttonContainer: `flex gap-x-2 mt-2 px-1`,
        };

      default:
        return {
          container: `bg-slate-900 p-5 border-5 shadow-[inset_0_0_30px_rgba(0,0,0,0.8)] text-white w-[20rem] h-[15rem] select-none overflow-y-auto custom-scroll z-0`,
          title: `text-2xl font-bold font-bungee`,
          text: ``,
          buttonContainer: `flex gap-x-2 mt-2`,
        };
    }
  };

  const styles = getVariantStyles();

  return (
    <group position={position}>
      {/* Papan utama dengan gambar */}
      <mesh geometry={boardGeo} material={boardMat} position={[0, 3, 0]} />
      <Html
        distanceFactor={10}
        position={!showInformation ? [0, 3, 0] : [0, 4.5, 0]}
      >
        {!showInformation ? (
          <div
            className={`w-[50px] h-[50px] bg-slate-900/50 p-5 border-5 shadow-[inset_0_0_30px_rgba(0,0,0,0.8)] text-white rotate-60 flex items-center justify-center cursor-alias backdrop-blur-md hover:scale-120 transition-transform duration-300 ease-in-out z-0`}
            onClick={() => setShowInformation(true)}
            style={{ borderColor: color }}
          >
            <p className="-rotate-60 select-none">i</p>
          </div>
        ) : (
          <div
            onClick={() => setShowInformation(false)}
            className={styles.container}
            style={{ borderColor: color }}
          >
            <Link
              href={linkProject}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white cursor-pointer hover:underline hover-text-color mb-2"
              style={
                {
                  '--hoverColor': color,
                } as React.CSSProperties
              }
            >
              <h2 className={styles.title} style={{ borderColor: color }}>
                {title}
              </h2>
            </Link>
            <p className={styles.text}>{text}</p>
            <div className={styles.buttonContainer}>
              <Icon logo="github" url={linkGithub} />
            </div>
          </div>
        )}
      </Html>

      {/* Tiang kiri */}
      <RigidBody type="fixed" colliders={false} position={[0, 0.5, -2.5]}>
        <mesh geometry={poleGeo} material={poleMat} />
        <CuboidCollider args={[0.2, 0.01, 0.2]} position={[0, -0.5, 0]} />
      </RigidBody>

      {/* Tiang kanan */}
      <RigidBody type="fixed" colliders={false} position={[0, 0.5, 2.5]}>
        <mesh geometry={poleGeo} material={poleMat} />
        <CuboidCollider args={[0.2, 0.01, 0.2]} position={[0, -0.5, 0]} />
      </RigidBody>
    </group>
  );
}
