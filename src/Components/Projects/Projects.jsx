import React, { useRef, useState, useEffect } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function ProjectsCarousel() {
  const scrollRef = useRef(null);
  const [centerIndex, setCenterIndex] = useState(0);

  const projects = [
    {
      id: 1,
      title: "UX Review Presentations",
      category: "Design",
      description:
        "Designed compelling presentation experiences with modern layout theory, visual hierarchy and fluid transitions.",
      image:
        "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 2,
      title: "Modern Dashboard Systems",
      category: "UI/UX",
      description:
        "Built an analytical dashboard with gradients, micro-interactions, widgets and real-time metric charts.",
      image:
        "https://images.unsplash.com/photo-1527689368864-3a821dbccc34?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 3,
      title: "Website Hero Revamp",
      category: "Branding",
      description:
        "Complete redesign of hero sections with motion-first approach, dynamic reels and brand-focused typography.",
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 4,
      title: "E-Commerce Platform",
      category: "Development",
      description:
        "Full-stack shopping experience with Stripe payments, cart logic and optimized delivery pipeline.",
      image:
        "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 5,
      title: "Mobile App UI Design",
      category: "UI/UX",
      description:
        "Designed mobile interfaces with gesture patterns, fluid bottom navigation and swift component transitions.",
      image:
        "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80",
    },
  ];

  // Detect which card is centered
  const detectCenter = () => {
    if (!scrollRef.current) return;

    const scrollLeft = scrollRef.current.scrollLeft;
    const containerWidth = scrollRef.current.clientWidth;
    const cardWidth = 360 + 40; // card + gap

    const center = scrollLeft + containerWidth / 2;
    const index = Math.round(center / cardWidth) - 1;

    setCenterIndex(Math.max(0, Math.min(projects.length - 1, index)));
  };

  useEffect(() => {
    detectCenter();
    const handleScroll = () => detectCenter();
    scrollRef.current?.addEventListener("scroll", handleScroll);

    return () =>
      scrollRef.current?.removeEventListener("scroll", handleScroll);
  }, []);

  const scroll = (dir) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: dir === "left" ? -400 : 400,
      behavior: "smooth",
    });
  };

  return (
    <div className="w-full min-h-screen py-20 flex flex-col items-center bg-transparent text-white">

      {/* Heading */}
      <h2 className="text-5xl font-bold tracking-tight mb-16 text-center bg-clip-text text-transparent bg-gradient-to-r from-secondary to-purple-500">
        My Projects
      </h2>

      <div className="relative w-full max-w-7xl flex items-center px-20">

        {/* Left Btn */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 z-20 p-3 rounded-full bg-black/40 backdrop-blur-md border border-white/10 hover:border-secondary transition-all"
        >
          <ArrowLeft size={22} />
        </button>

        {/* Scroll Container */}
        <div
          ref={scrollRef}
          className="flex gap-10 overflow-x-auto no-scrollbar px-4 scroll-smooth"
        >
          {projects.map((p, index) => {
            const isCenter = index === centerIndex;

            return (
              <div
                key={p.id}
                className={`
                  min-w-[360px] rounded-3xl p-6 border backdrop-blur-xl 
                  transition-all duration-500
                  ${
                    isCenter
                      ? "scale-110 z-20 border-secondary shadow-xl shadow-secondary/40"
                      : "scale-90 opacity-70 border-white/10"
                  }
                `}
              >
                {/* Image */}
                <div className="w-full h-56 rounded-2xl overflow-hidden relative mb-4">
                  <img
                    src={p.image}
                    alt={p.title}
                    className={`w-full h-full object-cover transition-transform duration-700 ${
                      isCenter ? "scale-110" : "scale-100"
                    }`}
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t from-black/60 to-transparent
                    transition-opacity duration-300 ${
                      isCenter ? "opacity-100" : "opacity-0"
                    }`}
                  ></div>
                </div>

                {/* Category */}
                <span className="px-3 py-1 text-xs rounded-full bg-secondary/20 text-secondary font-semibold uppercase tracking-wider">
                  {p.category}
                </span>

                {/* Title */}
                <h3
                  className={`text-2xl font-bold mt-3 mb-2 ${
                    isCenter ? "text-secondary" : "text-white"
                  }`}
                >
                  {p.title}
                </h3>

                {/* Desc */}
                <p className="text-gray-300 text-sm leading-relaxed">
                  {p.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Right Btn */}
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 z-20 p-3 rounded-full bg-black/40 backdrop-blur-md border border-white/10 hover:border-secondary transition-all"
        >
          <ArrowRight size={22} />
        </button>
      </div>

      <style jsx>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}
