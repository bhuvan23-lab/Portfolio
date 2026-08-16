"use client";
import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  useEffect(() => {
    import('aos').then((AOS) => {
      AOS.init({
        duration: 1000,
        once: true,
        easing: 'ease-out'
      });
    }).catch(() => {});
  }, []);


  return (
    <section id="home" className="relative w-full h-screen overflow-hidden bg-black">
      
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-[#1a0505] to-[#3f0a0a] z-0" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,#5a1010_0%,transparent_60%)] z-0 pointer-events-none" />

      {/* Content Container */}
      <div className="absolute inset-0 z-20 px-6 md:px-12 max-w-7xl mx-auto flex flex-col md:flex-row justify-center md:justify-between items-center w-full h-full pointer-events-none gap-10">
        
        {/* Left Side: Text and Buttons */}
        <div 
          className="flex flex-col items-start text-left max-w-lg lg:max-w-xl w-full md:w-1/2 z-10 pointer-events-auto mt-10 md:mt-0"
        >
          
          {/* Main Heading */}
          <h1 
            data-aos="fade-up"
            data-aos-delay="50"
            className="text-white text-4xl sm:text-5xl md:text-6xl mb-5 tracking-tight leading-[1.05] font-bold"
          >
            <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.15)]">
              Bhuvan Nilaji
            </span>
          </h1>

          {/* Subtitle */}
          <p 
            data-aos="fade-up"
            data-aos-delay="150"
            className="text-[#ff2a2a] bg-black/20 px-3 py-1 rounded-md text-xl md:text-2xl font-bold mb-4 tracking-wide"
          >
            <strong>Computer &amp; Communication</strong> Engineer
          </p>

          {/* Subheading */}
          <p 
            data-aos="fade-up"
            data-aos-delay="200"
            className="text-white/90 text-sm md:text-base lg:text-lg mb-8 max-w-sm md:max-w-md leading-relaxed drop-shadow-md"
          >
            A dedicated enthusiast with a passion for innovation and problem-solving, eager to apply technical skills and explore new technologies.
          </p>

          {/* Buttons */}
          <div 
            data-aos="fade-up"
            data-aos-delay="400"
            className="flex flex-row items-center gap-4 w-full"
          >
            <a 
              href="#projects" 
              className="px-6 py-2.5 md:px-7 md:py-3 text-xs md:text-sm rounded-full bg-white text-[#C93C3C] hover:bg-neutral-100 transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg inline-block text-center font-medium"
            >
              View My Work
            </a>
            
            <a 
              href="#contact" 
              className="px-6 py-2.5 md:px-7 md:py-3 text-xs md:text-sm rounded-full bg-transparent border border-white/50 text-white hover:bg-white/10 transition-all duration-300 backdrop-blur-md transform hover:-translate-y-0.5 inline-block text-center font-medium"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* Right Side: Floating Terminal */}
        <div 
          data-aos="fade-left"
          data-aos-delay="600"
          className="hidden md:flex flex-col w-full md:w-[45%] max-w-lg z-10 pointer-events-auto bg-[#111111]/80 backdrop-blur-md rounded-xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden transform hover:-translate-y-2 transition-transform duration-500"
        >
          {/* Terminal Header */}
          <div className="flex items-center px-4 py-3 bg-[#000000]/50 border-b border-white/5">
            <div className="flex space-x-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
            </div>
            <div className="mx-auto text-xs text-gray-400 font-mono flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
              bhuvan.exe
            </div>
          </div>
          
          {/* Terminal Body */}
          <div className="p-5 font-mono text-sm leading-relaxed overflow-x-auto text-left">
            <div className="flex text-gray-400 mb-2">
              <span className="text-green-400 mr-2">➜</span> 
              <span className="text-blue-400 mr-2">~</span> 
              <span className="text-white">./hello_world.sh</span>
            </div>
            <div className="text-gray-300">
              <span className="text-pink-400">const</span> <span className="text-blue-300">developer</span> = {'{'}
            </div>
            <div className="pl-4 text-gray-300">
              name: <span className="text-yellow-300">'Bhuvan Nilaji'</span>,
            </div>
            <div className="pl-4 text-gray-300">
              role: <span className="text-yellow-300">'Computer & Communication Engineer'</span>,
            </div>
            <div className="pl-4 text-gray-300">
              skills: [<span className="text-yellow-300">'C++'</span>, <span className="text-yellow-300">'Python'</span>, <span className="text-yellow-300">'Java'</span>],
            </div>
            <div className="pl-4 text-gray-300">
              status: <span className="text-green-400">"Ready to innovate"</span>
            </div>
            <div className="text-gray-300">
              {'}'};
            </div>
            <div className="mt-2 text-gray-400 flex items-center">
              <span className="text-green-400 mr-2">➜</span> 
              <span className="text-blue-400 mr-2">~</span>
              <span className="w-2 h-4 bg-gray-400 inline-block animate-pulse ml-1"></span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div 
        data-aos="fade-up"
        data-aos-delay="800"
        className="hidden md:block absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 pointer-events-none"
      >
        <div className="animate-bounce">
          <svg 
            className="w-5 h-5 text-white opacity-70" 
            fill="none" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth="2.5" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Hero;