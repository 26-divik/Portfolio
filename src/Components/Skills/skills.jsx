import React, { useState } from 'react';
import { Code, Database, Cloud, GitBranch, Wrench, Monitor } from 'lucide-react';
import { motion } from 'framer-motion';

const SkillsSection = ({ isDarkMode = true }) => {
  const [activeCategory, setActiveCategory] = useState('all');

  const skillCategories = [
    {
      id: 'languages',
      title: 'Languages',
      icon: <Code className="w-6 h-6" />,
      skills: ['Python', 'Java', 'C', 'JavaScript'],
    },
    {
      id: 'web',
      title: 'Web Development',
      icon: <Monitor className="w-6 h-6" />,
      skills: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Flask', 'NodeJS', 'ReactJS', 'Tailwind'],
    },
    {
      id: 'database',
      title: 'Databases',
      icon: <Database className="w-6 h-6" />,
      skills: ['SQLite3', 'Google Firebase', 'MongoDB'],
    },
    {
      id: 'devops',
      title: 'Version Control',
      icon: <GitBranch className="w-6 h-6" />,
      skills: ['Git', 'GitHub', 'GitLab', 'Docker'],
    },
    {
      id: 'cloud',
      title: 'Cloud Platforms',
      icon: <Cloud className="w-6 h-6" />,
      skills: ['AWS EC2', 'Google Cloud Storage', 'Azure VMs'],
    },
    {
      id: 'tools',
      title: 'Tools & Others',
      icon: <Wrench className="w-6 h-6" />,
      skills: ['discord.py', 'MS Office 365', 'Google Workspace', 'Figma', 'Google Apps Script'],
    }
  ];

  const filteredCategories = activeCategory === 'all' 
    ? skillCategories 
    : skillCategories.filter(cat => cat.id === activeCategory);

  const cardBg      = isDarkMode ? 'bg-white/[0.08] backdrop-blur-md'  : 'bg-black/[0.05] backdrop-blur-md';
  const textPrimary = isDarkMode ? 'text-[#f7fee7]'   : 'text-[#1c1917]';
  const cardBorder  = isDarkMode ? 'border-white/[0.15]'  : 'border-black/10';
  const skillText   = isDarkMode ? 'text-[#f7fee7]/70' : 'text-[#1c1917]/60';
  const skillBorder = isDarkMode ? 'border-white/20'  : 'border-black/20';

  return (
    <div className={`w-full py-10 px-4`}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
        >
          <h2 className={`text-2xl sm:text-4xl font-bold ${textPrimary} mb-4 font-primaryFont`}>
            SKILLS
          </h2>
          </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 gap-4">
          {filteredCategories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`${cardBg} rounded-xl p-4 border ${cardBorder} ${textPrimary} transition-all duration-300 hover:-translate-y-1 flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4`}
            >
              <div className="flex items-center gap-3 w-full sm:w-auto sm:flex-shrink-0">
                {/* Category Icon */}
                <div className={`p-2 rounded-lg border ${cardBorder} ${textPrimary} flex-shrink-0`}>
                  {category.icon}
                </div>

                {/* Category Title */}
                <h3 className={`text-base sm:text-lg font-semibold ${textPrimary}`}>
                  {category.title}
                </h3>
              </div>

              {/* Skills List */}
              <div className="flex flex-wrap gap-2 w-full sm:flex-1">
                {category.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className={`px-3 py-1 rounded-full border ${skillBorder} ${skillText} text-xs sm:text-sm font-medium whitespace-nowrap`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SkillsSection;