import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Portfolio",
    description:
      "A clean, responsive portfolio website showcasing my projects, skills, and experience with a focus on modern design and seamless user interaction.",
    technologies: ["React", "Tailwind", "JavaScript"],
    image: "/projects/portfolio.svg",
    githubLink: "https://github.com/26-divik/Portfolio",
    liveLink: "https://26-divik.netlify.app/",
  },
  {
    title: "MUN Hub",
    description:
      "A Model United Nations resource hub designed to organize event material and delegate tools.",
    technologies: ["React", "Node.js", "MongoDB"],
    image: "/projects/mun.svg",
    githubLink: "https://github.com/DIT-MUN/website-v1",
    liveLink: "https://dit-mun.github.io/website-v1/",
  },
  {
    title: "Chatbot",
    description:
      "A conversational interface demonstrating clean chatbot integration.",
    technologies: ["React", "API"],
    image: "/projects/whitebeard.png",
    githubLink: "https://github.com/26-divik/chatbot",
    liveLink: "https://robo-chatbot.onrender.com/",
  },
  {
    title: "GNJE Initiative",
    description:
      "An initiative web experience designed for clarity and fast navigation.",
    technologies: ["React", "JavaScript"],
    image: "/projects/gnje.png",
    githubLink: "https://gitlab.com/26-divik/gnje",
    liveLink: "",
  },
  {
    title: "CGC Project",
    description:
      "A UI-driven project showcase focusing on responsive sections and structured presentation.",
    technologies: ["React", "Tailwind", "Framer Motion"],
    image: "/projects/cgc.png",
    githubLink: "https://github.com/CGC-DITU/Website",
    liveLink: "",
  },
  {
    title: "KnowMe",
    description:
      "A personal discovery and portfolio experience designed to present identity and interests.",
    technologies: ["React", "CSS", "Vite"],
    image: "/projects/knowme.png",
    githubLink: "https://gitlab.com/Kingslayer47/knowme",
    liveLink: "",
  },
  {
    title: "Youthopia",
    description:
      "A youth-focused platform showcasing initiatives, programs and community-driven activities.",
    technologies: ["React", "Tailwind", "JavaScript"],
    image: "/projects/youthopia.svg",
    githubLink: "https://github.com/Youthopia-dit/Youthopia24-Backend",
    liveLink: "",
  },
  {
    title: "Spurthi",
    description:
      "A sports fest platform enabling event updates and structured presentation.",
    technologies: ["React", "Tailwind", "Vite"],
    image: "/projects/spurthi.svg",
    githubLink: "https://github.com/26-divik/sphurti2024",
    liveLink: "",
  },
];

export default function ProjectsShowcase({ isDarkMode = true }) {
  const cardBg = isDarkMode
    ? "bg-white/[0.08] backdrop-blur-md"
    : "bg-black/[0.05] backdrop-blur-md";
  const textPrimary = isDarkMode ? "text-[#f7fee7]" : "text-[#1c1917]";
  const textSecondary = isDarkMode
    ? "text-[#f7fee7]/60"
    : "text-[#1c1917]/60";
  const borderColor = isDarkMode ? "border-white/[0.15]" : "border-black/10";
  const tagBg = isDarkMode
    ? "bg-white/[0.08] border-white/[0.15]"
    : "bg-black/[0.05] border-black/10";
  const buttonBg = isDarkMode
    ? "bg-white/[0.08] hover:bg-white/[0.15]"
    : "bg-black/[0.05] hover:bg-black/10";

  return (
    <section className="w-full py-10 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
        >
          <h2
            className={`text-2xl sm:text-4xl font-bold ${textPrimary} font-primaryFont`}
          >
            PROJECTS
          </h2>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-4 sm:gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ translateY: -6 }}
              className={`${cardBg} rounded-2xl overflow-hidden border ${borderColor} transition-all duration-300`}
            >
              {/* Mobile: stacked layout | Desktop: side-by-side */}
              <div className="flex flex-col sm:flex-row">

                {/* Project Image — preserve full image without cropping */}
                <div className="w-full aspect-[16/8] sm:w-52 sm:h-44 md:w-64 md:h-52 flex-shrink-0 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-contain p-2"
                    loading="lazy"
                  />
                </div>

                {/* Project Content */}
                <div className="p-4 sm:p-5 md:p-6 flex flex-col gap-3 flex-1 min-w-0">

                  {/* Title */}
                  <h3
                    className={`text-base sm:text-lg md:text-xl font-semibold ${textPrimary} leading-tight`}
                  >
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p
                    className={`text-sm ${textSecondary} line-clamp-2 sm:line-clamp-3 leading-relaxed`}
                  >
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className={`text-xs px-2.5 py-0.5 rounded-full border ${tagBg} ${textSecondary}`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links — always row, auto width, no stretching */}
                  <div className="flex flex-row flex-wrap gap-2 pt-1">
                    <motion.a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm border ${borderColor} ${textPrimary} ${buttonBg} transition-all duration-200 whitespace-nowrap`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Github size={14} />
                      Code
                    </motion.a>

                    {project.liveLink?.trim() && (
                      <motion.a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm border ${borderColor} ${textPrimary} ${buttonBg} transition-all duration-200 whitespace-nowrap`}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <ExternalLink size={14} />
                        Live
                      </motion.a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}