import Navbar from "./Components/Navbar/Navbar";
import Hero from "./Components/Hero/Hero";
import CustomCursor from "./Components/CustomCursor";
import { useState } from "react";
import Preloader from "./Components/Preloader";
import Skills from "./Components/Skills/skills.jsx";
import Education from "./Components/Education/Education";
import logo from "./assets/logo.svg";
import Timeline from "./Components/Timeline/Timeline";
import GradientBackground from "./Components/GradientBackground";
import Certificates from "./Components/Certificates/Certificates.jsx";
import Projects from "./Components/Projects/Projects.jsx"
function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [loading, setLoading] = useState(true);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className={`w-full cursor-crosshair font-primaryFont`}>
      <GradientBackground isDarkMode={isDarkMode} />
      {/* <MorphingGradientBackground className="relative -z-20 "/> */}
      <CustomCursor />
      <Navbar isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />
      <Hero isDarkMode={isDarkMode} />
      <Education isDarkMode={isDarkMode} />
      <Skills isDarkMode={isDarkMode} />
      <Timeline isDarkMode={isDarkMode} />
      <Certificates isDarkMode={isDarkMode} />
      <Projects/>
    </div>
  );
}

export default App;
