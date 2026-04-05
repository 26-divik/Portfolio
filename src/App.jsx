import Navbar from "./Components/Navbar/Navbar";
import Hero from "./Components/Hero/Hero";
import CustomCursor from "./Components/CustomCursor";
import { useState } from "react";
import Preloader from "./Components/Preloader";
import Skills from "./Components/Skills/skills.jsx";
import Education from "./Components/Education/Education";
import logo from "./assets/logo.svg";
import Languages from "./Components/Languages/Languages.jsx";
import Timeline from "./Components/Timeline/Timeline";
import GradientBackground from "./Components/GradientBackground";
import Certificates from "./Components/Certificates/Certificates.jsx";
import Projects from "./Components/Projects/Projects.jsx";
import Contact from "./Components/Contact/Contact.jsx";

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [loading, setLoading] = useState(true);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className={`w-full cursor-crosshair font-primaryFont`}>
      <GradientBackground isDarkMode={isDarkMode} />
      <CustomCursor />
      <Navbar isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />
      <Hero isDarkMode={isDarkMode} />
      <div id="education">
        <Education isDarkMode={isDarkMode} />
      </div>
      <div id="languages">
        <Languages isDarkMode={isDarkMode} />
      </div>
      <div id="skills">
        <Skills isDarkMode={isDarkMode} />
      </div>
      <div id="projects">
        <Projects isDarkMode={isDarkMode} />
      </div>
      <div id="timeline">
        <Timeline isDarkMode={isDarkMode} />
      </div>
      <div id="certificates">
        <Certificates isDarkMode={isDarkMode} />
      </div>
      <div id="contact">
        <Contact isDarkMode={isDarkMode} />
      </div>
      
    </div>
  );
}

export default App;
