import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Preloader = ({ onFinish, logo }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let interval;
    if (progress < 100) {
      interval = setInterval(() => {
        setProgress((prev) => Math.min(prev + Math.random() * 15 + 8, 100));
      }, 150);
    } else {
      clearInterval(interval);
      setTimeout(() => {
        onFinish();
      }, 300);
    }
    return () => clearInterval(interval);
  }, [progress, onFinish]);

  return (
    <AnimatePresence>
      {progress < 100 && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center 
                     bg-[url('/assets/bg-pattern.svg')] bg-cover bg-center 
                     backdrop-blur-md bg-black/70"
        >
          {/* Logo / Icon */}
          {logo && (
            <motion.img
              src={logo}
              alt="logo"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="w-28 h-28 mb-6"
            />
          )}

          {/* Loading text */}
          <div className="text-3xl font-bold text-primary mb-6 font-poppins tracking-wide">
            Loading… {Math.floor(progress)}%
          </div>

          {/* Progress Bar */}
          <div className="w-64 h-3 bg-white/20 rounded-full overflow-hidden shadow-inner">
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.1, ease: "linear" }}
              className="h-full bg-primary rounded-full shadow-[0_0_15px_var(--color-primary)]"
            />
          </div>

          {/* Tagline */}
          <p className="mt-4 text-sm text-gray-300 tracking-wider font-poppins">
            Welcome to my portfolio…
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
