import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function GradientBackground({ isDarkMode = true }) {
  const reduce = useReducedMotion();

  // Yin-Yang color scheme
  const darkModeColors = [
    { blob: 'rgba(255, 255, 255, 0.18)', name: 'White Glow' },
    { blob: 'rgba(226, 232, 240, 0.15)', name: 'Soft Gray' },
    { blob: 'rgba(212, 212, 255, 0.12)', name: 'Faint Blue' },
  ];

  const lightModeColors = [
    { blob: 'rgba(35, 127, 200, .4)', name: 'Slate Charcoal' },
    { blob: 'rgba(93, 102, 132, .1)', name: 'Deep Navy' },
    { blob: 'rgba(51, 65, 85, .7)', name: 'Muted Graphite' },
  ];

  const colors = isDarkMode ? darkModeColors : lightModeColors;

  return (
    <div
      className={`fixed inset-0 overflow-hidden -z-10 transition-colors duration-700 ${
        isDarkMode
          ? 'bg-gradient-to-br from-[#403f3f] via-[#0f0f10] to-[#1f2937]'
          : 'bg-gradient-to-br from-[#c1bfce] via-[#ddd1c46a] to-[#809dba]'
      }`}
    >
      {/* Goo Filter */}
      <svg className="absolute w-0 h-0">
        <defs>
          <filter id="goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="20" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8"
              result="goo"
            />
            <feBlend in="SourceGraphic" in2="goo" />
          </filter>
        </defs>
      </svg>

      {/* Yin-Yang rotating blobs */}
      <div className="absolute inset-0" style={{ filter: 'url(#goo)' }}>
        {colors.map((c, i) => (
          <motion.div
            key={i}
            className={`absolute rounded-full ${
              isDarkMode ? 'mix-blend-screen' : 'mix-blend-multiply'
            }`}
            style={{
              width: `${420 + i * 100}px`,
              height: `${420 + i * 100}px`,
              background: `radial-gradient(circle, ${c.blob} 0%, transparent 70%)`,
              filter: 'blur(70px)',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
              opacity: 0.9 - i * 0.1,
            }}
            animate={
              reduce
                ? undefined
                : {
                    rotate: [0, 360],
                    scale: [1, 1.05, 0.95, 1],
                  }
            }
            transition={
              reduce
                ? undefined
                : {
                    duration: 80 + i * 20, // slow rotation
                    repeat: Infinity,
                    ease: 'linear',
                  }
            }
          />
        ))}
      </div>

      {/* Gentle texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.02] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}
