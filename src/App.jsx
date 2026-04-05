import Navbar from "./Components/Navbar/Navbar";
import Hero from "./Components/Hero/Hero";
import CustomCursor from "./Components/CustomCursor";
import { useEffect, useState } from "react";
import Preloader from "./Components/Preloader";
import Skills from "./Components/Skills/skills.jsx";
import Education from "./Components/Education/Education";
import Languages from "./Components/Languages/Languages.jsx";
import Timeline from "./Components/Timeline/Timeline";
import GradientBackground from "./Components/GradientBackground";
import Certificates from "./Components/Certificates/Certificates.jsx";
import Projects from "./Components/Projects/Projects.jsx";
import Contact from "./Components/Contact/Contact.jsx";

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isSiteLoaded, setIsSiteLoaded] = useState(
    document.readyState === "complete"
  );
  const [showPreloader, setShowPreloader] = useState(true);

  useEffect(() => {
    if (document.readyState === "complete") {
      setIsSiteLoaded(true);
      return;
    }

    const handleLoad = () => setIsSiteLoaded(true);
    window.addEventListener("load", handleLoad);

    return () => window.removeEventListener("load", handleLoad);
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className={`w-full cursor-crosshair font-primaryFont`}>
      {showPreloader && (
        <Preloader
          isSiteLoaded={isSiteLoaded}
          minPlayMs={4200}
          onFinish={() => setShowPreloader(false)}
        />
      )}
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
