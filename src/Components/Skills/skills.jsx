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

  const textPrimary = isDarkMode ? 'text-secondary' : 'text-dark';
  const cardBorder = isDarkMode ? 'border-secondary' : 'border-dark';
  const cardHoverBorder = isDarkMode ? 'shadow-secondary/60 hover:shadow-md' : 'shadow-dark hover:shadow-md';
  
  const skillBg = isDarkMode ? 'bg-gray-900/40' : 'bg-gray-100/40';
  const skillText = isDarkMode ? 'text-secondary' : 'text-dark';
  const skillHover = isDarkMode ? 'hover:bg-secondary/20' : 'hover:bg-dark/20';

  return (
    <div className={`w-full py-20 px-4`}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className={`text-2xl sm:text-4xl font-bold ${textPrimary} mb-4 font-primaryFont`}>
            SKILLS
          </h2>
          </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={` backdrop-blur-sm rounded-2xl p-6 border ${cardBorder} ${cardHoverBorder} ${textPrimary} transition-all duration-300 hover:shadow-lg hover:-translate-y-1`}
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className={`p-3 rounded-full backdrop-blur-sm border ${cardBorder} ${textPrimary}`}>
                  {category.icon}
                </div>
                <h3 className={`text-xl font-semibold ${textPrimary}`}>{category.title}</h3>
              </div>

              {/* Skills List */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className={`px-2 py-1.5 ${skillBg} ${skillText} rounded-lg text-sm font-medium ${skillHover} transition-colors duration-200`}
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