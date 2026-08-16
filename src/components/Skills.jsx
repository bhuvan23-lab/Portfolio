"use client";
import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillsData = [
    {
      category: 'Programming Languages',
      description: 'Proficient in core programming languages for problem-solving and application development.',
      skills: ['C', 'C++', 'Python', 'Java'],
      colSpan: 'md:col-span-2 lg:col-span-1.5',
      bgColor: 'bg-red-950/20 backdrop-blur-sm',
      borderColor: 'border-red-900/30',
    },
    {
      category: 'Web Development',
      description: 'Building responsive and functional web applications.',
      skills: ['HTML5', 'JavaScript', 'PHP', 'MySQL','CSS3'],
      colSpan: 'md:col-span-2 lg:col-span-1',
      bgColor: 'bg-red-950/10 backdrop-blur-sm',
      borderColor: 'border-red-900/20',
    },
    {
      category: 'Database & Others',
      description: 'Managing data storage, APIs, and backend services.',
      skills: ['MySQL', 'Android Studio'],
      colSpan: 'md:col-span-2 lg:col-span-1',
      bgColor: 'bg-red-950/20 backdrop-blur-sm',
      borderColor: 'border-red-900/30',
    },
    {
      category: 'Tools & Technologies',
      description: 'Leveraging modern tools for efficient development workflow.',
      skills: ['Git', 'GitHub', 'VS Code', 'Linux'],
      colSpan: 'md:col-span-2 lg:col-span-2',
      bgColor: 'bg-red-950/15 backdrop-blur-sm',
      borderColor: 'border-red-900/25',
    },
   
  ];

  return (
    <section id="skills" className="relative w-full bg-gradient-to-b from-[#1a0a0a] to-[#0a0505] py-24 md:py-32 overflow-hidden">
      {/* Subtle dot pattern background */}
      <div className="absolute inset-0 bg-[radial-gradient(#333333_1.5px,transparent_1.5px)] [background-size:24px_24px] opacity-60 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-20 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-8"
        >
          <div>
            <span className="inline-block text-xs text-red-400 uppercase tracking-[0.15em] px-4 py-2 bg-red-950/20 border border-red-900/30 rounded-full mb-6 shadow-sm">
              Technical Stack
            </span>
            <h2 className="text-5xl md:text-6xl lg:text-8xl text-white tracking-tight font-bold">
              Technical  <span className="text-[#C93C3C]">Knowledge</span>
            </h2>
          </div>

        </motion.div>

        {/* Bento Box Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[minmax(280px,auto)]">
          {skillsData.map((group, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true, margin: '-50px' }}
              className={`group relative ${group.colSpan} ${group.bgColor} border ${group.borderColor} rounded-[2rem] p-8 md:p-10 hover:shadow-2xl transition-all duration-500 overflow-hidden flex flex-col justify-between will-change-transform`}
            >
              {/* Subtle hover reveal gradient */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none" />

              <div className="relative z-10 mb-10">
                <h3 className="text-2xl md:text-3xl  text-white mb-3 tracking-tight group-hover:text-[#C93C3C] transition-colors duration-300">
                  {group.category}
                </h3>
                <p className="text-gray-400 text-sm md:text-base leading-relaxed  max-w-sm">
                  {group.description}
                </p>
              </div>

              <div className="relative z-10 flex flex-wrap gap-2.5">
                {group.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-4 py-2 text-sm text-gray-300 bg-black/40 border border-red-900/30 shadow-sm rounded-xl hover:shadow-md hover:-translate-y-1 hover:text-[#C93C3C] transition-all duration-300 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;