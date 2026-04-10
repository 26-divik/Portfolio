import React, { useEffect, useRef, useState, useMemo, useCallback } from "react";
import { motion } from "framer-motion";

/**
 * Optimized Timeline Component
 * Key optimizations:
 * - Reduced re-renders with useCallback
 * - Throttled scroll handlers
 * - CSS transforms for better performance
 * - Memoized static data
 * - Removed unnecessary state updates
 */

const Timeline = ({ isDarkMode = false }) => {
  const stickyRef = useRef(null);
  const scrollRef = useRef(null);
  const wrapperRef = useRef(null);
  const rafRef = useRef(null);
  const lastIndexRef = useRef(-1);

  const [isMobile, setIsMobile] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [navHeight, setNavHeight] = useState(0);

  const speedFactor = 0.25;
  const heightMultiplier = 1 / speedFactor;
  const textPrimary = isDarkMode ? "text-secondary" : "text-dark";
  const bgPrimary = isDarkMode ? "bg-secondary" : "bg-dark";

  // Memoize timeline data to prevent recreation
  const timelineItems = useMemo(() => [
  { 
    title: "DIT Cyber Gaming Coding",
    subtitle: "Co-Technical Head",
    date: "September 2023 - October 2025",
    responsibilities: [
      "Led technical execution of coding and gaming events",
      "Built automated registration & scoring workflows",
      "Managed backend operations and on-ground tech setups",
      "Coordinated a team of 10+ for smooth event flow"
    ]
  },
  { 
    title: "DIT Spurthi 2024",
    subtitle: "Technical Team Member",
    date: "January - March 2024",
    responsibilities: [
      "Maintained tech infrastructure for college events",
      "Resolved real-time technical issues",
      "Worked on registration systems & event logistics"
    ]
  },
  { 
    title: "DIT Youthopia 2024",
    subtitle: "Technical Team Member",
    date: "October - November 2024",
    responsibilities: [
      "Handled technical operations for a 10,000+ footfall fest",
      "Managed stage tech, scheduling systems & digital assets",
      "Collaborated across domains for seamless execution"
    ]
  },
  { 
    title: "DIT Deeksharambh 2024",
    subtitle: "Technical Team Member",
    date: "July - August 2024",
    responsibilities: [
      "Managed tech requirements for first-year orientation",
      "Handled AV systems and faculty coordination",
      "Assisted backstage flow & digital displays"
    ]
  },
  { 
    title: "DIT MUN Society",
    subtitle: "Technical Head",
    date: "June - November 2024",
    responsibilities: [
      "Led technical operations for MUN conferences",
      "Developed committee dashboards & automation tools",
      "Handled AV, hybrid sessions & volunteer training"
    ]
  },
  { 
    title: "DIT Cyber Gaming Coding",
    subtitle: "Advisor",
    date: "October 2025 - Present",
    responsibilities: [
      "Mentored technical team for event architecture",
      "Reviewed documentation & workflows",
      "Oversaw automation, scoring & optimization"
    ]
  }
], []);


  const headerVariants = useMemo(() => ({
    hidden: { opacity: 0, y: -12 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
  }), []);

  const cardVariants = useMemo(() => ({
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
  }), []);

  // Optimize mobile check
  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(prev => prev !== mobile ? mobile : prev);
    };
    
    checkMobile();
    
    let timeoutId;
    const debouncedResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(checkMobile, 150);
    };
    
    window.addEventListener("resize", debouncedResize, { passive: true });

    const measureNav = () => {
      const nav = document.querySelector("nav");
      const height = nav ? Math.ceil(nav.getBoundingClientRect().height) : 0;
      setNavHeight(prev => prev !== height ? height : prev);
    };
    measureNav();

    let ro;
    const nav = document.querySelector("nav");
    if (nav && typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(measureNav);
      ro.observe(nav);
    }

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener("resize", debouncedResize);
      if (ro) ro.disconnect();
    };
  }, []);

  // Desktop scroll -> horizontal transform (optimized)
  useEffect(() => {
    if (isMobile) return;

    const wrapper = wrapperRef.current;
    const scrollEl = scrollRef.current;
    if (!wrapper || !scrollEl) return;

    wrapper.style.height = `${timelineItems.length * 100 * heightMultiplier}dvh`;
    const maxTranslateVW = (timelineItems.length - 1) * 70 + 20;

    const onScroll = () => {
      if (rafRef.current) return; // Prevent multiple RAF calls
      
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        
        const offsetTop = wrapper.offsetTop;
        const scrollY = window.scrollY;
        const progress = scrollY - offsetTop;
        const range = wrapper.offsetHeight - window.innerHeight;
        const raw = range > 0 ? progress / range : 0;
        const pct = Math.max(0, Math.min(1, raw));
        const eased = Math.pow(pct, 1.05);

        scrollEl.style.transform = `translate3d(-${eased * maxTranslateVW}vw, 0, 0)`;

        const activeIndex = Math.round(eased * (timelineItems.length - 1));
        if (activeIndex !== lastIndexRef.current) {
          lastIndexRef.current = activeIndex;
          setCurrentIndex(activeIndex);
        }
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Debounce resize
    let resizeTimeout;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(onScroll, 100);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", handleResize);
      clearTimeout(resizeTimeout);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      if (wrapper) wrapper.style.height = "";
    };
  }, [isMobile, timelineItems.length, heightMultiplier]);

  // Mobile horizontal index tracking (throttled)
  useEffect(() => {
    if (!isMobile) return;
    const el = scrollRef.current;
    if (!el) return;

    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const visibleWidth = el.offsetWidth;
          const active = Math.round(el.scrollLeft / visibleWidth);
          if (active !== currentIndex) {
            setCurrentIndex(active);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    el.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => el.removeEventListener("scroll", onScroll);
  }, [isMobile, currentIndex]);

  const skipTimeline = useCallback(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    const target = wrapper.offsetTop + wrapper.offsetHeight - navHeight + 8;
    window.scrollTo({ top: target, behavior: "smooth" });
  }, [navHeight]);

  // === MOBILE ===
  if (isMobile) {
    return (
      <section ref={wrapperRef} className="w-full relative">
        <div className="text-center pt-6 pb-3">
          <motion.h2 className={`text-2xl font-semibold ${textPrimary} font-primaryFont`} initial="hidden" animate="visible" variants={headerVariants}>
            AREA OF RESPONSIBILITY
          </motion.h2>
          <p className={`${textPrimary} text-sm mt-1`}>Swipe to explore</p>
        </div>
        <div className="relative" style={{ minHeight: "65vh" }}>
          
          {/* Animated timeline line */}
          <motion.div 
            className={`absolute left-0 right-0 h-[2px] ${bgPrimary} z-10 pointer-events-none`} 
            style={{ top: '50%', marginTop: '-1px' }}
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 3, repeat: Infinity }}
          />

          <div
            ref={scrollRef}
            className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide"
            style={{ height: "65vh", WebkitOverflowScrolling: "touch" }}
          >
            {timelineItems.map((item, i) => {
              const isEven = i % 2 === 0;
              const isActive = currentIndex === i;
              
              return (
                <div key={i} className="w-screen flex-shrink-0 snap-center relative">
                  <div className="relative w-full h-full flex items-center justify-center px-6">

                    {/* Animated dot */}
                    <motion.div 
                      className="absolute left-1/2 z-50"
                      style={{ top: '50%', transform: 'translate(-50%, -50%)' }}
                    >
                      <motion.div
                        className={`w-5 h-5 rounded-full ${bgPrimary} shadow-lg`}
                        animate={isActive ? { scale: [1, 1.3, 1] } : { scale: 1 }}
                        transition={{ duration: 1.4, repeat: isActive ? Infinity : 0 }}
                      />
                    </motion.div>

                    <div 
                      className="absolute left-1/2 w-full max-w-sm px-6"
                      style={{
                        top: isEven ? '50%' : 'auto',
                        bottom: isEven ? 'auto' : '30%',
                        transform: isEven ? 'translate(-50%, calc(-100% - 40px))' : 'translate(-50%, 40px)'
                      }}
                    >
                      {/* Hover animated card */}
                      <motion.article
                        whileHover={{ scale: 1.04, boxShadow: "0 8px 24px rgba(0,0,0,0.20)" }}
                        transition={{ type: "spring", stiffness: 180, damping: 14 }}
                        className={`w-full rounded-xl p-5 shadow-lg cursor-pointer border ${isDarkMode ? 'bg-white/[0.08] backdrop-blur-md border-white/[0.15]' : 'bg-black/[0.05] backdrop-blur-md border-black/10'}`}
                      >
                        <h3 className={`text-lg font-bold ${textPrimary}`}>{item.title}</h3>
                        <p className={`mt-1 font-medium ${textPrimary}`}>{item.subtitle}</p>
                        <p className={`text-sm mt-2 ${textPrimary}`}>{item.date || item.description}</p>
                      </motion.article>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <style>{`.scrollbar-hide::-webkit-scrollbar{ display: none; } .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }`}</style>
      </section>
    );
  }

  // === DESKTOP ===
  return (
    <section ref={wrapperRef} className="w-full relative py-8">
      <div ref={stickyRef} className="sticky top-0 left-0 w-full h-[100dvh] overflow-hidden">
        
        <motion.div 
          initial="hidden" 
          animate="visible" 
          variants={headerVariants} 
          className="absolute top-4 left-1/2 -translate-x-1/2 text-center z-[100] px-8 py-4 "
        >
          <h2 className={`text-2xl font-bold font-primaryFont sm:text-4xl ${textPrimary}`}>AREA OF RESPONSIBILITY</h2>
          <p className={`${textPrimary} text-sm mt-1`}>Scroll to explore </p>
          <button
            onClick={skipTimeline}
            className={`mt-3 border-2 ${textPrimary} px-5 py-2 rounded-lg hover:${bgPrimary}/20 transition font-medium`}
          >
            Skip Timeline
          </button>
        </motion.div>

        {/* Animated Desktop Line */}
        <motion.div
          className={`absolute left-0 right-0 h-[2px] ${bgPrimary} z-10 pointer-events-none`} 
          style={{ top: '60%', marginTop: '10px' }} 
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 3, repeat: Infinity }}
        />

        <div
          ref={scrollRef}
          className="h-full flex items-center will-change-transform"
          style={{ width: `${timelineItems.length * 70}vw`, transform: "translate3d(0,0,0)" }}
        >
          {timelineItems.map((item, i) => {
            const isEven = i % 2 === 0;
            const isActive = currentIndex === i;
            
            return (
              <div 
                key={i} 
                className="h-full flex items-center justify-center relative"
                style={{ 
                  width: '70vw',
                  paddingLeft: i === 0 ? '20vw' : '0',
                  paddingRight: '0'
                }}
              >
                {/* Animated Dot */}
                <motion.div
                  className="absolute left-1/2 z-50 transition-transform duration-300"
                  style={{ 
                    top: '61.7%', 
                    transform: 'translate(-50%, -50%)'
                  }}
                >
                  <motion.div 
                    className={`w-6 h-6 rounded-full ${bgPrimary} shadow-xl`}
                    animate={isActive ? { scale: [1, 1.2, 1] } : { scale: 1 }}
                    transition={{ duration: 1.6, repeat: isActive ? Infinity : 0 }}
                  />
                </motion.div>

                <div
                  className="absolute left-1/2 -translate-x-1/2 w-[75%] max-w-[350px] z-20"
                  style={{
                    top: isEven ? '63%' : 'auto',
                    bottom: isEven ? 'auto' : '15%',
                    transform: isEven 
                      ? 'translate(-50%, calc(-100% - 60px))' 
                      : 'translate(-50%, 60px)'
                  }}
                >
                  {/* Hover animated desktop card */}
                  <motion.article
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ amount: 0.2, once: false }}
                    variants={cardVariants}
                    whileHover={{ scale: 1.05, boxShadow: "0 12px 32px rgba(0,0,0,0.25)" }}
                    transition={{ type: "spring", stiffness: 160, damping: 12 }}
                    className={`w-full rounded-xl p-6 shadow-xl cursor-pointer border ${isDarkMode ? 'bg-white/[0.08] backdrop-blur-md border-white/[0.15]' : 'bg-black/[0.05] backdrop-blur-md border-black/10'}`}
                  >
                    <h3 className={`text-xl font-bold mb-2 ${textPrimary}`}>{item.title}</h3>
                    <p className={`${textPrimary} mb-2 font-medium text-base`}>{item.subtitle}</p>
                    <p className={`${textPrimary} text-xs leading-relaxed`}>{item.date || item.description}</p>
                  </motion.article>
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Timeline;
