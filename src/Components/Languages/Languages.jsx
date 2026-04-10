import React from "react";
import { motion } from "framer-motion";
import { MdOutlineTranslate, MdOpenInNew } from "react-icons/md";
import { TbLanguage } from "react-icons/tb";

const Languages = ({ isDarkMode }) => {
  const textPrimary = isDarkMode ? "text-secondary" : "text-dark";
  const textSecondary = isDarkMode ? "text-secondary/40" : "text-dark/60";
  const borderColor = isDarkMode ? "border-secondary/20" : "border-dark/15";
  const badgeBg = isDarkMode ? "bg-secondary/10" : "bg-dark/5";

  const fadeUp = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const stagger = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.15 },
    },
  };

  const languages = [
    {
      name: "English",
      level: "Professional Proficiency",
      credential: {
        label: "IELTS — Band 6.5",
        hasLink: true,
        url: "/Certificates/ielts.pdf",
      },
    },
    {
      name: "Hindi",
      level: "Full Native Proficiency",
      credential: {
        label: "Native",
        hasLink: false,
      },
    },
  ];

  return (
    <motion.div
      className="flex flex-col items-center w-full py-20 px-4 gap-12"
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.2 }}
    >
      {/* Single Section Heading */}
      <motion.div
        variants={fadeUp}
        className={`flex items-center gap-3 font-bold font-primaryFont text-3xl sm:text-5xl ${textPrimary}`}
      >
        <h1>LANGUAGES</h1>
      </motion.div>

      {/* Language Cards Row */}
      <div className="flex flex-col sm:flex-row w-full justify-around items-center gap-8">
        {languages.map((lang) => (
          <motion.div
            key={lang.name}
            className={`flex items-start gap-5 p-6 w-full sm:w-auto`}
            variants={fadeUp}
            whileHover={{ scale: 1.04 }}
            transition={{ type: "spring", stiffness: 120 }}
          >

            {/* Text Block */}
            <div className="flex flex-col items-start gap-1">
              <p className={`text-2xl sm:text-3xl font-semibold ${textPrimary}`}>
                {lang.name}
              </p>
              <p className={`text-lg sm:text-xl ${textSecondary}`}>
                {lang.level}
              </p>

              {/* Credential Badge */}
              <div className="flex items-center gap-2 mt-2">
                <span
                  className={`text-lg sm:text-xl ${textSecondary}`}
                >
                  {lang.credential.label}
                </span>

                {lang.credential.hasLink && (
                  <a
                    href={lang.credential.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="View Certificate"
                  >
                    <motion.div
                      whileHover={{ scale: 1.2, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 200 }}
                      className={`text-lg ${textSecondary} hover:opacity-80`}
                    >
                      <MdOpenInNew />
                    </motion.div>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Languages;