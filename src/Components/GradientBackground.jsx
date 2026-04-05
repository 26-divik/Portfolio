import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

const THREE_SRC = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js';
const VANTA_SRC = 'https://cdn.jsdelivr.net/npm/vanta@latest/dist/vanta.dots.min.js';

function loadScript(src) {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) {
      resolve();
      return;
    }

    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.body.appendChild(script);
  });
}

export default function GradientBackground({ isDarkMode = true }) {
  const reduceMotion = useReducedMotion();
  const backgroundRef = useRef(null);
  const effectRef = useRef(null);

  useEffect(() => {
    if (reduceMotion) {
      if (effectRef.current) {
        effectRef.current.destroy();
        effectRef.current = null;
      }
      return undefined;
    }

    let cancelled = false;

    const setVanta = async () => {
      try {
        await loadScript(THREE_SRC);
        await loadScript(VANTA_SRC);

        if (cancelled || !window.VANTA || !backgroundRef.current) {
          return;
        }

        if (effectRef.current) {
          effectRef.current.destroy();
        }

        effectRef.current = window.VANTA.DOTS({
          el: backgroundRef.current,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200.0,
          minWidth: 200.0,
          scale: 1.0,
          scaleMobile: 1.0,
          color: isDarkMode ? 0x595655 : 0x595655,
          color2: isDarkMode ? 0x7c7671 : 0x7c7671,
          backgroundColor: isDarkMode ? 0x1a1919 : 0xc4c4c4,
        });
      } catch {
        // Keep static fallback background if CDN resources fail to load.
      }
    };

    setVanta();

    return () => {
      cancelled = true;
      if (effectRef.current) {
        effectRef.current.destroy();
        effectRef.current = null;
      }
    };
  }, [isDarkMode, reduceMotion]);

  return (
    <div
      ref={backgroundRef}
      className={`fixed inset-0 -z-10 overflow-hidden transition-colors duration-700 ${
        isDarkMode
          ? 'bg-[#1a1919]'
          : 'bg-[#c5baba]'
      }`}
    />
  );
}
