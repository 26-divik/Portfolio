import React, { useRef, useEffect } from "react";

const isTouchDevice = () => {
  if (typeof window === "undefined") return false;
  return (
    "ontouchstart" in window ||
    navigator.maxTouchPoints > 0 ||
    navigator.msMaxTouchPoints > 0
  );
};

const CustomCursor = () => {
  const cursorRef = useRef(null);
  const [showCursor, setShowCursor] = React.useState(true);

  useEffect(() => {
    if (isTouchDevice()) {
      setShowCursor(false);
      return;
    }
    
    let lastUpdateTime = 0;
    const throttleMs = 16; // ~60fps throttle
    
    const moveCursor = (e) => {
      const now = Date.now();
      if (now - lastUpdateTime < throttleMs) return;
      lastUpdateTime = now;
      
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
      }
    };
    
    document.addEventListener("mousemove", moveCursor, { passive: true });
    return () => document.removeEventListener("mousemove", moveCursor);
  }, []);

  if (!showCursor) return null;

  return (
    <div
      ref={cursorRef}
      style={{
        position: "fixed",
        left: 0,
        top: 0,
        width: 60,
        height: 60,
        pointerEvents: "none",
        transform: "translate(-50%, -50%)",
        borderRadius: "50%",
        border: "2.5px solid var(--color-primary)",
        zIndex: 9999,
        backdropFilter: "invert(1)",
        WebkitBackdropFilter: "invert(1)",
        mixBlendMode: "normal",
      }}
    />
  );
};

export default CustomCursor;
