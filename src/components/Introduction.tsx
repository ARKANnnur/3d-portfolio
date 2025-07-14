'use client';
import { useState, useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import Icon from '@/components/Icon';
import useMultiKeyHold from '@/utils/Use-multi-key-hold';
import { CarStart } from '@/feature/effect/Sound-effects';

export default function Introduction({
  setIsDark,
  isDark,
}: {
  setIsDark: (isDark: boolean) => void;
  isDark: boolean;
}) {
  const [isShow, setIsShow] = useState(true);
  const [sfxStart, setSfxStart] = useState(false);
  const [hideButton, setHideButton] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const { startKey, stopKey } = useMultiKeyHold();

  const bind = (key: string) => ({
    onMouseDown: () => startKey(key),
    onMouseUp: () => stopKey(key),
    onMouseLeave: () => stopKey(key),
    onTouchStart: () => startKey(key),
    onTouchEnd: () => stopKey(key),
  });

  useLayoutEffect(() => {
    if (!panelRef.current) return;

    if (isShow) {
      gsap.to(panelRef.current, {
        duration: 0.5,
        autoAlpha: 1, // opacity + visibility
        ease: 'power2.out',
        display: 'block',
        delay: 0.2,
      });
    } else {
      gsap.to(panelRef.current, {
        duration: 0.5,
        autoAlpha: 0,
        ease: 'power2.in',
        onComplete: () => {
          // Optional: hide element completely after animasi selesai
          if (panelRef.current) {
            panelRef.current.style.display = 'none';
          }
        },
      });
    }
  }, [isShow]);

  useLayoutEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const keysToBlock = [
        'ArrowUp',
        'ArrowDown',
        'ArrowLeft',
        'ArrowRight',
        ' ',
      ]; // bisa tambah 'Space', dll
      if (keysToBlock.includes(e.key)) {
        e.preventDefault(); // 🔥 blokir aksi default browser
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div className="w-dvw h-dvh flex items-center justify-center absolute top-0 left-0">
      <div className="absolute top-0 right-0 cursor-pointer flex items-center gap-4">
        <div className="lg:hidden">
          {!hideButton ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="size-6 text-white drop-shadow-xl drop-shadow-white"
              onClick={() => setHideButton(true)}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
              />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="size-6 text-white drop-shadow-xl drop-shadow-white"
              onClick={() => setHideButton(false)}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88"
              />
            </svg>
          )}
        </div>
        <div className="">
          {isDark ? (
            <svg
              className="w-6 h-6 text-white drop-shadow-xl drop-shadow-white"
              onClick={() => setIsDark(false)}
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 21a9 9 0 0 1-.5-17.986V3c-.354.966-.5 1.911-.5 3a9 9 0 0 0 9 9c.239 0 .254.018.488 0A9.004 9.004 0 0 1 12 21Z"
              />
            </svg>
          ) : (
            <svg
              className="w-6 h-6 text-white drop-shadow-xl drop-shadow-yellow-500"
              onClick={() => setIsDark(true)}
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 5V3m0 18v-2M7.05 7.05 5.636 5.636m12.728 12.728L16.95 16.95M5 12H3m18 0h-2M7.05 16.95l-1.414 1.414M18.364 5.636 16.95 7.05M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z"
              />
            </svg>
          )}
        </div>
        <div
          className={`m-4 select-none font-semibold text-2xl font-bungee text-shadow ${
            isDark ? 'text-white' : 'text-blue-500'
          } p-2`}
          onClick={() => setIsShow((show) => !show)}
        >
          A
        </div>
      </div>

      <div className={`top-0 left-0 text-white font-mono font-bold bg-slate-900 px-2 py-0.5 transform inline-block border-4 border-yellow-400 invisible hidden absolute ${isShow ? 'lg:visible' : 'lg:invisible'} transition duration-300 ease-in-out transform`}>
        Use Arrow keyboard to move the car ↑ ↓ → ←
      </div>

      <div
        ref={panelRef}
        style={{ opacity: 0, display: 'none' }}
        className={`text-white z-20 min-h-[60dvh] w-full m-[2%] sm:m-0 sm:min-h-[40dvh] sm:w-[60%] lg:w-[50%] bg-slate-900 p-5 border-4 border-[#F9DC5C]/30 shadow-[inset_0_0_20px_rgba(0,0,0,0.6)] relative`}
      >
        <div className="flex justify-between select-none font-bungee">
          <h1 className="text-3xl font-light tracking-wider text-gray-100 mb-4">
            Hi, I&apos;m{' '}
            <span className="text-yellow-400 font-mono font-bold bg-yellow-400/10 px-2 py-0.5 transform -rotate-4 inline-block border border-yellow-400/30 mr-2">
              Dzikri
            </span>
            .
          </h1>
          <div
            className={`text-nowrap ${
              isShow ? 'cursor-pointer' : 'pointer-events-none'
            }`}
            onClick={() => {
              setSfxStart(true);
              setIsShow(false);
            }}
          >
            <div className="text-red-300 font-mono font-bold bg-red-300/10 px-2 py-0.5 transform rotate-1 inline-block border border-red-300/30">
              [ close ]
            </div>
          </div>
          <CarStart triggerDrive={sfxStart} />
        </div>

        <p className="text-lg leading-relaxed text-gray-100 select-none font-light tracking-wider">
          A front-end developer obsessed with merging{' '}
          <span className="text-pink-400 font-mono font-bold bg-pink-400/10 px-2 py-0.5 transform -rotate-1 inline-block border border-pink-400/30">
            &lt;code/&gt;
          </span>{' '}
          and{' '}
          <span className="text-blue-300 font-mono font-bold bg-blue-300/10 px-2 py-0.5 transform rotate-1 inline-block border border-blue-300/30">
            ▲ art
          </span>
          . I craft{' '}
          <span className="text-emerald-300 font-mono font-bold bg-emerald-300/10 px-2 py-0.5 transform -rotate-0.5 inline-block border border-emerald-300/30">
            ◆ unique websites
          </span>{' '}
          with WebGL magic, 3D interactions, and polygonal animations—creating
          digital experiences that are{' '}
          <span className="text-amber-300 font-mono font-bold italic bg-gradient-to-r from-amber-300/20 to-orange-300/20 px-2 py-0.5 transform rotate-0.5 inline-block border border-amber-300/30">
            ⬢ felt, not just seen
          </span>
          .
        </p>

        <div className="flex justify-center gap-x-5 items-center mt-5">
          <Icon logo="github" url="https://github.com/ARKANnnur/" />
          <Icon logo="behance" url="https://www.behance.net/dzikri-arkannur/" />
          <Icon
            logo="linkedin"
            url="https://www.linkedin.com/in/dzikri-arkannur-836bbb244/"
          />
          <Icon logo="instagram" url="https://www.instagram.com/arkannrs/" />
        </div>

        <div className="absolute bottom-0 right-0 text-yellow-400 font-mono font-bold bg-red-300/10 px-2 py-0.5 transform inline-block border border-red-300/30">
          darkannur@gmail.com
        </div>
      </div>

      {/* button for mobile or tablet */}
      <div
        className={`absolute bottom-0 right-0 flex justify-between select-none z-10 h-auto w-full ${
          hideButton ? 'opacity-0 lg:opacity-0' : 'opacity-100 lg:opacity-0'
        }`}
      >
        <div className="flex flex-col m-[2%] gap-y-4">
          <button
            {...bind('ArrowUp')}
            className="bg-white/90 backdrop-blur-sm text-gray-800 px-8 py-6 hover:bg-gray-800 hover:text-white transition-all duration-300 shadow-lg border border-gray-200"
            style={{ clipPath: 'polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)' }}
          >
            <ForwardIcon />
          </button>
          <button
            {...bind('ArrowDown')}
            className="bg-white/90 backdrop-blur-sm text-gray-800 px-8 py-6 hover:bg-gray-800 hover:text-white transition-all duration-300 shadow-lg border border-gray-200"
            style={{ clipPath: 'polygon(0% 0%, 100% 0%, 80% 100%, 20% 100%)' }}
          >
            <BackwardIcon />
          </button>
        </div>
        <div className="flex items-center gap-x-4 m-[2%]">
          <button
            {...bind('ArrowLeft')}
            className="bg-white/90 backdrop-blur-sm text-gray-800 px-8 py-6 hover:bg-gray-800 hover:text-white transition-all duration-300 shadow-lg border border-gray-200"
            style={{ clipPath: 'polygon(0% 20%, 100% 0%, 100% 100%, 0% 80%)' }}
          >
            <LeftIcon />
          </button>
          <button
            {...bind('ArrowRight')}
            className="bg-white/90 backdrop-blur-sm text-gray-800 px-8 py-6 hover:bg-gray-800 hover:text-white transition-all duration-300 shadow-lg border border-gray-200"
            style={{ clipPath: 'polygon(0% 0%, 100% 20%, 100% 80%, 0% 100%)' }}
          >
            <RightIcon />
          </button>
        </div>
      </div>
    </div>
  );
}

const ForwardIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2L22 20H2L12 2Z" />
  </svg>
);

const BackwardIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 22L2 4H22L12 22Z" />
  </svg>
);

const LeftIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M2 12L20 2V22L2 12Z" />
  </svg>
);

const RightIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M22 12L4 22V2L22 12Z" />
  </svg>
);
