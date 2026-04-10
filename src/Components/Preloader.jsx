import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import preloaderGif from "../assets/preloader.gif";

const FADE_OUT_MS = 450;

const Preloader = ({ isSiteLoaded, minPlayMs = 4200, onFinish }) => {
  const [minPlayComplete, setMinPlayComplete] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const minPlayTimer = setTimeout(() => {
      setMinPlayComplete(true);
    }, minPlayMs);

    return () => clearTimeout(minPlayTimer);
  }, [minPlayMs]);

  useEffect(() => {
    if (!isSiteLoaded || !minPlayComplete || !isVisible) return;

    setIsVisible(false);
    const finishTimer = setTimeout(() => {
      onFinish();
    }, FADE_OUT_MS);

    return () => clearTimeout(finishTimer);
  }, [isSiteLoaded, minPlayComplete, isVisible, onFinish]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: FADE_OUT_MS / 1000 }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-black"
        >
          <motion.img
            key="preloader-gif"
            src={preloaderGif}
            alt="Loading"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="w-56 sm:w-72 md:w-80 h-auto object-contain"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
