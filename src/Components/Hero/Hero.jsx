import React from "react";
import { motion } from "framer-motion";
import me from "../../assets/me.jpeg";

// Typewriter component
const Typewriter = ({ words, speed, className }) => {
  const [currentWordIndex, setCurrentWordIndex] = React.useState(0);
  const [currentText, setCurrentText] = React.useState(words[0] || "");
  const [isDeleting, setIsDeleting] = React.useState(false);

  React.useEffect(() => {
    const currentWord = words[currentWordIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (currentText.length < currentWord.length) {
            setCurrentText(currentWord.slice(0, currentText.length + 1));
          } else {
            setTimeout(() => setIsDeleting(true), 1500);
          }
        } else {
          if (currentText.length > 0) {
            setCurrentText(currentText.slice(0, -1));
          } else {
            setIsDeleting(false);
            setCurrentWordIndex((currentWordIndex + 1) % words.length);
          }
        }
      },
      isDeleting ? speed / 2 : speed
    );

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, currentWordIndex, words, speed]);

  return <span className={className}>{currentText}<span style={{ opacity: 0.7 }}>|</span></span>;
};

const Hero = ({ isDarkMode = true }) => {
  return (
    <div className="relative w-full min-h-screen overflow-hidden flex items-center justify-center">
      {/* Hero Content */}
      <motion.div
        className="relative z-10 flex flex-col-reverse md:flex-row md:justify-around justify-center items-center w-full h-full gap-8 md:gap-12 px-4"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "tween", duration: 0.3, delay: 0.2 }}
      >
        <div>
          <h1
            className={`text-2xl sm:text-6xl ${
              isDarkMode ? "text-secondary" : "text-dark"
            } md:text-4xl lg:text-6xl whitespace-nowrap text-center md:text-left m-2`}
          >
            Hey! I am <span className="font-bold">Divik Goel</span>
          </h1>
          <h2
            className={`text-xl sm:text-5xl ${
              isDarkMode ? "text-secondary" : "text-dark"
            } md:text-3xl lg:text-5xl text-center md:text-left m-2`}
          >
            curious Computer Science student
          </h2>
          <div className={`flex flex-row items-center justify-center md:justify-start m-2 ${
              isDarkMode ? "text-secondary" : "text-dark"
            }`}>
            <span className="text-xl sm:text-5xl font-bold md:text-3xl lg:text-5xl">
              Building&nbsp;
            </span>
            <Typewriter 
              words={["projects.", "myself."]}
              speed={100}
              className="text-xl sm:text-5xl font-bold md:text-3xl lg:text-5xl"
            />
          </div>
        </div>
        
        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ 
            opacity: 1, 
            scale: 1
          }}
          transition={{ 
            type: "spring", 
            stiffness: 100, 
            damping: 10, 
            delay: 0.4 
          }}
          whileHover={{ 
            scale: 1.05,
            transition: { 
              duration: 0.3,
              ease: "easeOut"
            }
          }}
          className="relative custom-cursor-hide"
        >
          <motion.img 
            src={me} 
            alt="Divik Goel" 
            className="w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 object-cover rounded-4xl shadow-lg"
            whileHover={{
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
              transition: { duration: 0.3 }
            }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Hero;