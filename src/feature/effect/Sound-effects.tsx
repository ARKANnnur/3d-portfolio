import { useLayoutEffect, useRef, useState } from 'react';
import useSound from 'use-sound';
export function CarStart({
  triggerDrive,
  onPlayed,
}: {
  triggerDrive: boolean;
  onPlayed?: () => boolean | undefined;
}) {
  const [play] = useSound('/sfx/car-start.mp3', { volume: 0.5 });
  const hasPlayed = useRef(false);

  useLayoutEffect(() => {
    if (triggerDrive && !hasPlayed.current) {
      play();
      hasPlayed.current = true;
      if (onPlayed) onPlayed();
    }
  }, [triggerDrive, play, onPlayed]);

  return null;
}
export function CarDrive() {
  const [, setIsDriving] = useState(false);
  const [play, { stop }] = useSound('/sfx/car-drive-2.mp3', {
    volume: 1,
    loop: true, // penting agar suara terus menyala saat tombol ditekan
  });

  const isPressed = useRef(false); // untuk mencegah spam play

  useLayoutEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        (e.key === 'ArrowUp' || e.key === 'ArrowDown') &&
        !isPressed.current
      ) {
        isPressed.current = true;
        setIsDriving(true);
        play(); // mainkan saat ditekan
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
        isPressed.current = false;
        setIsDriving(false);
        stop(); // hentikan saat dilepas
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      stop(); // pastikan suara dihentikan saat komponen unmount
    };
  }, [play, stop]);

  return null;
}

export function BackgroundMusic({ sfx }: { sfx: string }) {
  const [play, { stop }] = useSound(`/sfx/${sfx}`, {
    volume: 0.4,
    loop: true,
    soundEnabled: true,
  });

  useLayoutEffect(() => {
    play(); // mulai saat komponen dipasang

    return () => stop(); // berhenti saat dilepas
  }, [play, stop]);

  return null;
}
