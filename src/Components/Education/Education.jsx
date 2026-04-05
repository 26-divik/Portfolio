import React from "react";
import { motion } from "framer-motion";
import { FaGraduationCap, FaBriefcase } from "react-icons/fa";

const Education = ({ isDarkMode }) => {
  const textPrimary = isDarkMode ? "text-secondary" : "text-dark";
  const textSecondary = isDarkMode ? "text-secondary/40" : "text-dark/60";

  // Common animation variant for scroll-in effect
  const fadeUp = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <div className="flex flex-col sm:flex-row w-full py-20 px-4 justify-around items-center gap-10">
      {/* Education Section */}
      <motion.div
        className="flex flex-col gap-6"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }} // triggers when 30% in view
      >
        <motion.div
          className={`text-center p-2 font-bold font-primaryFont text-2xl sm:text-4xl ${textPrimary}`}
        >
          <h1>EDUCATION</h1>
        </motion.div>

        {/* School */}
        <motion.div
          className="flex items-center gap-6 justify-start"
          variants={fadeUp}
          whileHover={{ scale: 1.03 }}
          transition={{ type: "spring", stiffness: 100 }}
        >
          <motion.div whileHover={{ rotate: -10, scale: 1.1 }}>
            <FaGraduationCap className={`text-2xl sm:text-4xl ${textPrimary}`} />
          </motion.div>
          <div className="flex flex-col items-start">
            <p className={`text-lg sm:text-2xl ${textPrimary}`}>School 2022</p>
            <p className={`text-md sm:text-xl ${textSecondary}`}>
              Shardein School
            </p>
            <p className={`text-md sm:text-xl ${textSecondary}`}>
              Muzaffarnagar, India
            </p>
          </div>
        </motion.div>

        {/* College */}
        <motion.div
          className="flex gap-6 items-center justify-center"
          variants={fadeUp}
          whileHover={{ scale: 1.03 }}
        >
          <motion.div whileHover={{ rotate: 10, scale: 1.1 }}>
            <FaGraduationCap className={`text-2xl sm:text-4xl ${textPrimary}`} />
          </motion.div>
          <div className="flex flex-col items-start">
            <p className={`text-lg sm:text-2xl ${textPrimary}`}>
              Bachelors of Technology in CSE, 2026
            </p>
            <p className={`text-md sm:text-xl ${textSecondary}`}>
              DIT University
            </p>
            <p className={`text-md sm:text-xl ${textSecondary}`}>
              Dehradun, India
            </p>
          </div>
        </motion.div>
      </motion.div>

      {/* Work Experience Section */}
      <motion.div
        className="flex flex-col gap-6"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }}
      >
        <motion.div
          className={`text-center p-2 font-bold font-primaryFont text-xl sm:text-3xl ${textPrimary}`}
        >
          <h1>WORK EXPERIENCE</h1>
        </motion.div>

        <motion.div
          className="flex gap-6 items-center justify-center"
          variants={fadeUp}
          whileHover={{ scale: 1.03 }}
        >
          <motion.div whileHover={{ rotate: 10, scale: 1.1 }}>
            <FaBriefcase className={`text-2xl sm:text-4xl ${textPrimary}`} />
          </motion.div>
          <div className="flex flex-col items-start">
            <p className={`text-lg sm:text-2xl ${textPrimary}`}>
              Technical Subject Matter Expert Intern
            </p>
            <p className={`text-md sm:text-xl ${textSecondary}`}>
              June - August 2024
            </p>
            <p className={`text-md sm:text-xl ${textSecondary}`}>
              Techcurators (TC group of companies)
            </p>
            <p className={`text-md sm:text-xl ${textSecondary}`}>
              New Delhi, India
            </p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Education;
