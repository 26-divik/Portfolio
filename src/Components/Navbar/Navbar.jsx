import React, { useState, useEffect } from "react";
import { RxHamburgerMenu, RxCross1 } from "react-icons/rx";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import "@theme-toggles/react/css/DarkInner.css";
import { DarkInner } from "@theme-toggles/react";
import Menu from "./Menu";
import logoDark from "../../assets/logo_dark.svg";
import logoLight from "../../assets/logo_light.svg";

const Navbar = ({ isDarkMode, toggleDarkMode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < lastScrollY || currentScrollY < 10) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 10) {
        setIsVisible(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <>
      <motion.nav
        className={`w-full flex fixed top-0 left-0 items-center 
        justify-between pl-3 pr-6 py-3 font-primaryFont
        z-50 backdrop-blur-sm ${
          isDarkMode ? "text-secondary" : "text-dark"
        }`}
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: isVisible ? 0 : -100, opacity: isVisible ? 1 : 0 }}
        transition={{ type: "tween", duration: 0.3, ease: "easeInOut" }}
      >

        {/* LEFT LOGO / NAME */}
        <motion.div 
          onClick={() => window.location.reload()}
          className="flex items-center justify-center cursor-pointer group"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <img 
            src={isDarkMode ? logoDark : logoLight} 
            alt="Logo" 
            className="h-14 w-14 object-contain" 
          />
        </motion.div>

        {/* CENTER MENU */}
        <div className="hidden lg:flex flex-1 justify-center">
          <ul className="flex gap-16 items-center">
            <li className="relative group">
              <button 
                className={`text-bold border-b-2 border-transparent flex items-center gap-1
                  ${isDarkMode ? "hover:border-secondary" : "hover:border-dark"}
                  transition-colors duration-300`}
              >
                ABOUT
                <ChevronDown 
                  size={16} 
                  className="transition-transform duration-300 group-hover:rotate-180"
                />
              </button>
              
              {/* Dropdown - shows on group hover */}
              <div
                className={`absolute top-full left-0 mt-2 w-48 rounded-lg border
                  opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 ${
                  isDarkMode
                    ? "bg-white/[0.08] backdrop-blur-md border-white/[0.15] shadow-lg"
                    : "bg-black/[0.05] backdrop-blur-md border-black/10 shadow-lg"
                } z-50`}
              >
                <ul className="py-2">
                  <li>
                    <button 
                      onClick={() => scrollToSection('education')}
                      className={`w-full text-left px-4 py-2 ${
                        isDarkMode ? "text-[#f7fee7] hover:bg-white/10" : "text-[#1c1917] hover:bg-black/10"
                      } transition-colors duration-200`}
                    >
                      Education & Experience
                    </button>
                  </li>
                                    <li>
                                      <button 
                                        onClick={() => scrollToSection('languages')}
                                        className={`w-full text-left px-4 py-2 ${
                                          isDarkMode ? "text-[#f7fee7] hover:bg-white/10" : "text-[#1c1917] hover:bg-black/10"
                                        } transition-colors duration-200`}
                                      >
                                        Languages
                                      </button>
                                    </li>
                  <li>
                    <button 
                      onClick={() => scrollToSection('skills')}
                      className={`w-full text-left px-4 py-2 ${
                        isDarkMode ? "text-[#f7fee7] hover:bg-white/10" : "text-[#1c1917] hover:bg-black/10"
                      } transition-colors duration-200`}
                    >
                      Skills
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => scrollToSection('timeline')}
                      className={`w-full text-left px-4 py-2 ${
                        isDarkMode ? "text-[#f7fee7] hover:bg-white/10" : "text-[#1c1917] hover:bg-black/10"
                      } transition-colors duration-200`}
                    >
                      Area of Responsibility
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => scrollToSection('certificates')}
                      className={`w-full text-left px-4 py-2 ${
                        isDarkMode ? "text-[#f7fee7] hover:bg-white/10" : "text-[#1c1917] hover:bg-black/10"
                      } transition-colors duration-200`}
                    >
                      Certifications
                    </button>
                  </li>
                </ul>
              </div>
            </li>
            <li 
              onClick={() => scrollToSection('projects')}
              className={`text-bold border-b-2 border-transparent 
                ${isDarkMode ? "hover:border-secondary" : "hover:border-dark"}
                transition-colors duration-300 cursor-pointer`}
            >
              PROJECTS
            </li>
            <li 
              onClick={() => scrollToSection('contact')}
              className={`text-bold border-b-2 border-transparent 
                ${isDarkMode ? "hover:border-secondary" : "hover:border-dark"}
                transition-colors duration-300 cursor-pointer`}
            >
              CONTACT
            </li>
            <li>
              <a
                href="/Divik Goel.pdf"
                download="Divik Goel.pdf"
                className={`text-bold border-b-2 border-transparent 
                  ${isDarkMode ? "hover:border-secondary" : "hover:border-dark"}
                  transition-colors duration-300 cursor-pointer`}
              >
                CV
              </a>
            </li>
          </ul>
        </div>

        {/* RIGHT ICONS */}
        <div className="flex items-center gap-4">

          {/* MOBILE HAMBURGER (properly aligned now) */}
          <div className="block lg:hidden">
            {isOpen ? (
              <RxCross1
                onClick={() => setIsOpen(!isOpen)}
                className="text-3xl cursor-pointer"
              />
            ) : (
              <RxHamburgerMenu
                onClick={() => setIsOpen(!isOpen)}
                className="text-3xl cursor-pointer"
              />
            )}
          </div>

          {/* THEME TOGGLE (aligned properly) */}
          <div
            role="button"
            tabIndex={0}
            onClick={toggleDarkMode}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                toggleDarkMode();
              }
            }}
            aria-label="Toggle theme"
            aria-pressed={isDarkMode}
            className="p-1 rounded cursor-pointer flex items-center justify-center"
          >
            <DarkInner
              duration={750}
              className={`text-2xl ${
                isDarkMode ? "text-secondary" : "text-dark"
              }`}
            />
          </div>

        </div>
      </motion.nav>

      <AnimatePresence>
        {isOpen && <Menu isDarkMode={isDarkMode} onClose={() => setIsOpen(false)} />}
      </AnimatePresence>
    </>
  );
};

export default Navbar;