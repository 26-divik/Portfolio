import React, { useState, useEffect } from "react";
import { RxHamburgerMenu, RxCross1 } from "react-icons/rx";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import "@theme-toggles/react/css/Within.css";
import { Within } from "@theme-toggles/react";
import Menu from "./Menu";
import logoDark from "../../assets/logo_dark.svg";
import logoLight from "../../assets/logo_light.svg";

const Navbar = ({ isDarkMode, toggleDarkMode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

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
                className={`absolute top-full left-0 mt-2 w-48 rounded-lg border backdrop-blur-2xl
                  opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 ${
                  isDarkMode 
                    ? "border-secondary/30 shadow-lg shadow-secondary/10" 
                    :  "border-dark/30 shadow-lg shadow-dark/10"
                } backdrop-blur-sm z-50`}
              >
                <ul className="py-2">
                  <li>
                    <button className={`w-full text-left px-4 py-2 ${
                      isDarkMode ? "text-secondary hover:bg-secondary/10" : "text-dark hover:bg-dark/10"
                    } transition-colors duration-200`}>
                      Education
                    </button>
                  </li>
                  <li>
                    <button className={`w-full text-left px-4 py-2 ${
                      isDarkMode ? "text-secondary hover:bg-secondary/10" : "text-dark hover:bg-dark/10"
                    } transition-colors duration-200`}>
                      Experience
                    </button>
                  </li>
                  <li>
                    <button className={`w-full text-left px-4 py-2 ${
                      isDarkMode ? "text-secondary hover:bg-secondary/10" : "text-dark hover:bg-dark/10"
                    } transition-colors duration-200`}>
                      Skills
                    </button>
                  </li>
                </ul>
              </div>
            </li>
            <li className={`text-bold border-b-2 border-transparent 
              ${isDarkMode ? "hover:border-secondary" : "hover:border-dark"}
              transition-colors duration-300 cursor-pointer`}>
              PROJECTS
            </li>
            <li className={`text-bold border-b-2 border-transparent 
              ${isDarkMode ? "hover:border-secondary" : "hover:border-dark"}
              transition-colors duration-300 cursor-pointer`}>
              CONTACT
            </li>
            <li className={`text-bold border-b-2 border-transparent 
              ${isDarkMode ? "hover:border-secondary" : "hover:border-dark"}
              transition-colors duration-300 cursor-pointer`}>
              CV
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
            <Within
              reversed={isDarkMode}
              duration={750}
              className={`text-2xl ${
                isDarkMode ? "text-secondary" : "text-dark"
              }`}
            />
          </div>

        </div>
      </motion.nav>

      <AnimatePresence>{isOpen && <Menu isDarkMode={isDarkMode} />}</AnimatePresence>
    </>
  );
};

export default Navbar;