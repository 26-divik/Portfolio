import React, { useState } from "react";
import { ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Certificates({ isDarkMode = true }) {
  const [currentPage, setCurrentPage] = useState(1);
  const certificatesPerPage = 6;

  const allCertificates = [
    {
      title: "Entrepreneurship: Launching an Innovative Business",
      issuer: "University of Maryland – Maryland Technology Enterprise Institute (via Coursera)",
      date: "June 30, 2025",
      type: "Specialization Certificate (4-course series)",
      image: "/Certificates/entrepreneurship.pdf",
      id: 1,
    },
    {
      title: "SME Intern Internship",
      issuer: "TechCurators",
      date: "June 10, 2024 – August 10, 2024",
      type: "Certificate of Experience",
      image: "/Certificates/Tc.png",
      id: 2,
    },
    {
      title: "Letter of Recommendation",
      issuer: "Kshitij Goel, Co-founder, TechCurators",
      date: "August 10, 2024",
      type: "Recommendation Letter",
      image: "/Certificates/lor.pdf",
      id: 3,
    },
    {
      title: "L'Oréal Sustainability Challenge 2025",
      issuer: "L'Oréal (via Unstop)",
      date: "2025",
      type: "Certificate of Participation",
      image: "/Certificates/Adobe participation .jpg",
      id: 4,
    },
    {
      title: "Introduction to Software Engineering",
      issuer: "IBM (via Coursera)",
      date: "April 14, 2025",
      type: "Course Certificate",
      image: "/Certificates/se.pdf",
      id: 5,
    },
    {
      title: "Python for Data Science, AI & Development",
      issuer: "IBM (via Coursera)",
      date: "November 5, 2024",
      type: "Course Certificate",
      image: "/Certificates/python.pdf",
      id: 6,
    },
    {
      title: "Introduction to Containers with Docker, Kubernetes & OpenShift",
      issuer: "IBM (via Coursera)",
      date: "April 2, 2025",
      type: "Course Certificate",
      image: "/Certificates/docker.pdf",
      id: 7,
    },
    {
      title: "ChatGPT Prompt Engineering for Developers",
      issuer: "DeepLearning.AI (with OpenAI)",
      date: "August 2025",
      type: "Course Certificate",
      image: "/Certificates/Deeplearning.jpg",
      id: 8,
    },
    {
      title: "Introduction to HTML, CSS, & JavaScript",
      issuer: "IBM (via Coursera)",
      date: "November 15, 2024",
      type: "Course Certificate",
      image: "/Certificates/html,css,js.pdf",
      id: 9,
    },
    {
      title: "Programming with JavaScript",
      issuer: "Meta (via Coursera)",
      date: "April 2, 2025",
      type: "Course Certificate",
      image: "/Certificates/js.pdf",
      id: 10,
    },
    {
      title: "Introduction to Relational Databases (RDBMS)",
      issuer: "IBM (via Coursera)",
      date: "April 5, 2024",
      type: "Course Certificate",
      image: "/Certificates/dbms.pdf",
      id: 11,
    },
    {
      title: "Basics of Cisco Networking",
      issuer: "LearnQuest (via Coursera)",
      date: "October 27, 2024",
      type: "Course Certificate",
      image: "/Certificates/cn.pdf",
      id: 12,
    },
    {
      title: "Introduction to Java",
      issuer: "LearnQuest (via Coursera)",
      date: "October 16, 2023",
      type: "Course Certificate",
      image: "/Certificates/java.pdf",
      id: 13,
    },
    {
      title: "Command Line Basics in Linux",
      issuer: "Coursera Project Network",
      date: "March 28, 2024",
      type: "Project Certificate",
      image: "/Certificates/linux.pdf",
      id: 14,
    },
    {
      title: "HTML + CSS + JavaScript (Beginner Level)",
      issuer: "TEDFORGE SOLUTIONS PRIVATE LIMITED",
      date: "July 30, 2023",
      type: "Certificate of Technical Course Completion",
      image: "/Certificates/Html css js tedforge.JPG",
      id: 15,
    },
  ];

  const totalPages = Math.ceil(allCertificates.length / certificatesPerPage);
  const startIndex = (currentPage - 1) * certificatesPerPage;
  const currentCertificates = allCertificates.slice(startIndex, startIndex + certificatesPerPage);

  const cardBg        = isDarkMode ? 'bg-white/[0.08] backdrop-blur-md'  : 'bg-black/[0.05] backdrop-blur-md';
  const textPrimary   = isDarkMode ? 'text-[#f7fee7]'   : 'text-[#1c1917]';
  const cardBorder    = isDarkMode ? 'border-white/[0.15]'  : 'border-black/10';
  const textSecondary = isDarkMode ? 'text-[#f7fee7]/60' : 'text-[#1c1917]/60';
  const iconBorder    = isDarkMode ? 'border-white/20 hover:border-white/40' : 'border-black/20 hover:border-black/40';
  const buttonBg      = isDarkMode ? 'bg-white/[0.08] backdrop-blur-md hover:bg-white/[0.15]' : 'bg-black/[0.05] backdrop-blur-md hover:bg-black/10';
  const buttonDisabled = 'opacity-50 cursor-not-allowed';

  return (
    <section className={`w-full px-4 py-8`}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
        >
          <h2 className={`text-2xl sm:text-4xl font-bold ${textPrimary} font-primaryFont`}>
            CERTIFICATIONS & CREDENTIALS
          </h2>
        </motion.div>

        {/* Certificates Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {currentCertificates.map((cert, index) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={`${cardBg} rounded-2xl p-5 border ${cardBorder}
                             transition-all duration-300 hover:-translate-y-1
                             flex justify-between items-start gap-4`}
              >
                <div className="flex-1">
                  <p className={`text-lg font-semibold ${textPrimary}`}>
                    {cert.title}
                  </p>
                  <p className={`text-sm ${textSecondary} mt-2`}>
                    {cert.issuer}
                  </p>
                  <p className={`text-xs ${textSecondary} mt-2`}>
                    {cert.date}
                  </p>
                </div>

                <a
                  href={cert.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-1 rounded-full border ${iconBorder} ${textPrimary}
                             transition-all duration-200 flex-shrink-0`}
                >
                  <ExternalLink size={20} />
                </a>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Pagination Controls */}
        <div className="flex items-center justify-center gap-4 mt-12">
          <button
            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
            className={`p-2 rounded-lg border ${cardBorder} ${buttonBg} ${textPrimary}
                       transition-all duration-200 ${currentPage === 1 ? buttonDisabled : 'hover:scale-110'}`}
          >
            <ChevronLeft size={24} />
          </button>

          <div className="flex items-center gap-2">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`w-10 h-10 rounded-lg border ${cardBorder} transition-all duration-200
                           ${currentPage === i + 1 
                             ? `${buttonBg} ${textPrimary} font-semibold` 
                             : `${textSecondary} hover:${buttonBg}`}`}
              >
                {i + 1}
              </button>
            ))}
          </div>

          <button
            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
            disabled={currentPage === totalPages}
            className={`p-2 rounded-lg border ${cardBorder} ${buttonBg} ${textPrimary}
                       transition-all duration-200 ${currentPage === totalPages ? buttonDisabled : 'hover:scale-110'}`}
          >
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Page Info */}
        <p className={`text-center mt-4 text-sm ${textSecondary}`}>
          Showing {startIndex + 1}-{Math.min(startIndex + certificatesPerPage, allCertificates.length)} of {allCertificates.length} certificates
        </p>
      </div>
    </section>
  );
}