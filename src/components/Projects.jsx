"use client";
import React from 'react';
import { motion } from 'framer-motion';
const project1Img = '/images/project/project1.png';
const projectRgbtImg = '/images/project/project_rgbt.png';
const project2Img = '/images/project/project2.png';
const project3Img = '/images/project/project3.png';


const Projects = () => {
  const projects = [
    {
      title: "SentinAI",
      subtitle: 'AI-Powered Smart Surveillance System',
      description: 'Developed SentinAI, an intelligent surveillance dashboard. The system provides real-time camera monitoring, AI-based threat detection, instant security alerts, and event history logging through a clean and interactive web dashboard.',
      image: project1Img,
      link: '#',
      features: [
        'Real-time camera monitoring',
        'AI-based threat detection',
        'Instant security alerts',
        'Event history logging'
      ],
      techStack: ['HTML/CSS', 'JavaScript', 'AI', 'Security'],
    },
    {
      title: 'RGBT Pedestrian Detector',
      subtitle: 'AI-Powered RGB-Thermal Fusion Framework',
      description: 'Developed an advanced AI-based RGB-Thermal pedestrian detection framework by optimizing the baseline Quality-aware RGBT Fusion Detector (QFDet). Designed novel cross-modal fusion and attention strategies to accurately detect pedestrians in low-light and drone-captured environments using the VTUAV-det dataset.',
      image: projectRgbtImg,
      link: '#',
      features: [
        'Cross-modal feature-level fusion strategies',
        'Cross-modal attention mechanisms for modal alignment',
        'Multi-scale feature fusion for small objects',
        'Optimized baseline QFDet with high efficiency'
      ],
      techStack: ['Python', 'PyTorch', 'Computer Vision', 'Deep Learning'],
    },
    {
      title: 'Mid-Day Meal Automation System',
      subtitle: 'Faculty-Mentored Web Development Project',
      description: 'Built a full-stack web application to automate data entry, food inventory tracking, and reporting for a Government School’s Mid-Day Meal Program. Designed and implemented custom database schemas for real-time reporting.',
      image: project2Img,
      link: '#',
      features: [
        'Automated data entry and reporting',
        'Food inventory & meal distribution tracking',
        'Efficient database schema design',
        'PHP & MySQL back-end logic'
      ],
      techStack: ['HTML/CSS', 'PHP', 'MySQL', 'JavaScript'],
    },
    {
      title: 'SET Card Game',
      subtitle: 'Multiplayer Pattern Recognition Game',
      description: 'Designed and developed an interactive multiplayer SET card game featuring customizable table configurations, AI bot players, deck category selection, and automated dealing algorithms.',
      image: project3Img,
      link: '#',
      features: [
        'Configurable multiplayer tables (2 to 10 players)',
        'AI bot player integration (Maverick, Dealer, Rookie)',
        'Custom deck category selection & creation',
        'Pattern matching logic & automated dealing'
      ],
      techStack: ['JavaScript', 'HTML/CSS', 'Game Logic', 'UI/UX Design'],
    },
  ]; return (
    <section id="projects" className="relative w-full bg-[#0a0505] py-24 md:py-32 overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-[#0a0505] to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#0a0505] to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8"
        >
          <div>
            <span className="inline-block text-xs text-[#C93C3C] uppercase tracking-[0.15em] px-4 py-2 bg-[#C93C3C]/10 border border-[#C93C3C]/20 rounded-full mb-6">
              Selected Works
            </span>
            <h2 className="text-5xl md:text-6xl lg:text-8xl text-white tracking-tight font-bold">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C93C3C] to-red-400">Projects</span>
            </h2>
          </div>

        </motion.div>

        <div className="space-y-16 md:space-y-32">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
              viewport={{ once: true, margin: '-100px' }}
              className="group relative"
            >
              {/* Project Card */}
              <div className={`relative bg-[#111111] rounded-[2.5rem] p-6 md:p-8 lg:p-12 shadow-[0_8px_30px_rgba(0,0,0,0.5)] border border-[#C93C3C]/20 hover:shadow-[0_20px_60px_rgba(201,60,60,0.1)] hover:border-[#C93C3C]/40 transition-all duration-500 flex flex-col ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-10 lg:gap-16 items-center`}>

                {/* Image Section */}
                <div className="w-full lg:w-[55%] relative rounded-[1.5rem] overflow-hidden shadow-lg bg-[#1a1a1a] aspect-video group-hover:shadow-2xl transition-all duration-500">
                  <div className="absolute inset-0 bg-[#C93C3C]/10 mix-blend-overlay group-hover:opacity-0 transition-opacity duration-700 z-10 pointer-events-none"></div>

                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>

                {/* Content Section */}
                <div className="w-full lg:w-[45%] flex flex-col justify-center">
                  <div className="mb-6">
                    <h3 className="text-3xl md:text-4xl text-white mb-3 tracking-tight group-hover:text-[#C93C3C] transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-[#C93C3C] text-lg tracking-wide">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-8">
                    {project.description}
                  </p>

                  <div className="mb-8">
                    <h4 className="text-xs text-gray-400 uppercase tracking-widest mb-4">Key Features</h4>
                    <ul className="space-y-3">
                      {project.features.map((feature, i) => (
                        <li key={i} className="flex items-start">
                          <svg className="w-5 h-5 text-[#C93C3C] mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-white text-sm md:text-base">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-10">
                    {project.techStack.map((tech, i) => (
                      <span key={i} className="px-3 py-1.5 text-xs text-gray-300 bg-[#C93C3C]/10 border border-[#C93C3C]/20 rounded-lg group-hover:border-[#C93C3C]/40 group-hover:bg-[#C93C3C]/20 group-hover:text-white hover:!text-[#C93C3C] transition-all cursor-default shadow-sm hover:shadow-md">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-8 py-4 bg-[#C93C3C] text-white rounded-xl hover:bg-[#b03030] hover:shadow-[0_10px_25px_rgba(201,60,60,0.4)] hover:-translate-y-1 transition-all duration-300 w-full md:w-auto"
                    >
                      Explore Project
                      <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
