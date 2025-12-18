import React, { useState } from "react";
import { ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Certificates({ isDarkMode = true }) {
  const [currentPage, setCurrentPage] = useState(1);
  const certificatesPerPage = 6;

  const allCertificates = Array.from({ length: 12 }).map((_, i) => ({
    title: "Letter Of Recommendation",
    issuer: "Kshitij Goel (Co-Founder, TechCurators)",
    date: "August 2024",
    link: "#",
    id: i,
  }));

  const totalPages = Math.ceil(allCertificates.length / certificatesPerPage);
  const startIndex = (currentPage - 1) * certificatesPerPage;
  const currentCertificates = allCertificates.slice(startIndex, startIndex + certificatesPerPage);

  const textPrimary = isDarkMode ? 'text-secondary' : 'text-dark';
  const cardBorder = isDarkMode ? 'border-secondary/30' : 'border-dark/30';
  const cardHoverBorder = isDarkMode ? 'shadow-secondary/20 hover:shadow-secondary/40' : 'shadow-dark/20 hover:shadow-dark/40';
  const textSecondary = isDarkMode ? 'text-secondary/70' : 'text-dark/70';
  const iconBorder = isDarkMode ? 'border-secondary/30 hover:border-secondary hover:text-secondary' : 'border-dark/30 hover:border-dark hover:text-dark';
  const buttonBg = isDarkMode ? 'bg-secondary/10 hover:bg-secondary/20' : 'bg-dark/10 hover:bg-dark/20';
  const buttonDisabled = isDarkMode ? 'opacity-50 cursor-not-allowed' : 'opacity-50 cursor-not-allowed';

  return (
    <section className={`w-full px-4 py-8`}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className={`text-2xl sm:text-4xl font-bold ${textPrimary} font-primaryFont`}>
            CERTIFICATIONS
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
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={`backdrop-blur-sm rounded-2xl p-5 border ${cardBorder} ${cardHoverBorder} 
                             transition-all duration-300 hover:shadow-lg hover:-translate-y-1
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
                  href={cert.link}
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