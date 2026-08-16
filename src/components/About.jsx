"use client";
import React from 'react';

const About = () => {
  return (
    <section id="about" className="bg-gradient-to-b from-[#3f1919] to-[#1a0a0a] pt-20 pb-40 px-6 md:px-12 w-full relative overflow-hidden font-sans flex flex-col justify-center">
      <div className="max-w-4xl mx-auto w-full flex flex-col items-center text-center">

        {/* Info Content */}
        <div data-aos="fade-up" data-aos-delay="200" className="text-white mt-8 md:mt-12 relative z-20 w-full">
          
          <p className="text-lg mb-12 leading-relaxed max-w-3xl mx-auto text-gray-300 text-center">
            My name is <span className="text-[#C93C3C] text-xl mx-1 tracking-wide uppercase font-bold">BHUVAN NILAJI</span>, a dedicated <strong className="text-white font-bold">Computer &amp; Communication</strong> enthusiast with a passion for innovation and problem-solving. I&apos;m eager to apply my technical skills & enthusiasm for exploring new technologies in a challenging role. My objective is to contribute to a dynamic team where I can leverage my abilities to tackle complex problems and continuously learn.
          </p>

          {/* Horizontal Skills Row with SVG Icons */}
          <div className="flex items-center justify-center gap-8 mt-8 flex-wrap">
            {/* C++ Icon */}
            <div 
              data-aos="zoom-in" data-aos-delay="300"
              className="flex flex-col items-center gap-2 hover:scale-110 transition-transform duration-300 cursor-pointer"
            >
              <div className="w-16 h-16 md:w-20 md:h-20 bg-white/15 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/20">
                <span className="text-white text-2xl md:text-3xl font-bold">C++</span>
              </div>
            </div>
            {/* Python Icon */}
            <div 
              data-aos="zoom-in" data-aos-delay="400"
              className="flex flex-col items-center gap-2 hover:scale-110 transition-transform duration-300 cursor-pointer"
            >
              <div className="w-16 h-16 md:w-20 md:h-20 bg-white/15 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/20">
                <svg className="w-10 h-10 md:w-12 md:h-12" viewBox="0 0 256 255" xmlns="http://www.w3.org/2000/svg">
                  <defs><linearGradient id="pyA" x1="12.96%" y1="12.07%" x2="79.64%" y2="78.8%"><stop offset="0%" stopColor="#387EB8"/><stop offset="100%" stopColor="#366994"/></linearGradient><linearGradient id="pyB" x1="19.13%" y1="20.58%" x2="90.42%" y2="88.29%"><stop offset="0%" stopColor="#FFE052"/><stop offset="100%" stopColor="#FFC331"/></linearGradient></defs>
                  <path d="M126.916.072c-64.832 0-60.784 28.115-60.784 28.115l.072 29.128h61.868v8.745H41.631S.145 61.355.145 126.77c0 65.417 36.21 63.097 36.21 63.097h21.61v-30.356s-1.165-36.21 35.632-36.21h61.362s34.475.557 34.475-33.319V33.97S194.67.072 126.916.072zM92.802 19.66a11.12 11.12 0 0 1 11.13 11.13 11.12 11.12 0 0 1-11.13 11.13 11.12 11.12 0 0 1-11.13-11.13 11.12 11.12 0 0 1 11.13-11.13z" fill="url(#pyA)"/>
                  <path d="M128.757 254.126c64.832 0 60.784-28.115 60.784-28.115l-.072-29.127H127.6v-8.746h86.441s41.486 4.705 41.486-60.712c0-65.416-36.21-63.096-36.21-63.096h-21.61v30.355s1.165 36.21-35.632 36.21h-61.362s-34.475-.557-34.475 33.32v56.013s-5.235 33.897 62.518 33.897zm34.114-19.586a11.12 11.12 0 0 1-11.13-11.13 11.12 11.12 0 0 1 11.13-11.131 11.12 11.12 0 0 1 11.13 11.13 11.12 11.12 0 0 1-11.13 11.13z" fill="url(#pyB)"/>
                </svg>
              </div>
            </div>
            {/* Java Icon */}
            <div 
              data-aos="zoom-in" data-aos-delay="500"
              className="flex flex-col items-center gap-2 hover:scale-110 transition-transform duration-300 cursor-pointer"
            >
              <div className="w-16 h-16 md:w-20 md:h-20 bg-white/15 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/20">
                <span className="text-white text-xl md:text-2xl font-bold">Java</span>
              </div>
            </div>
            {/* Android Studio Icon */}
            <div 
              data-aos="zoom-in" data-aos-delay="600"
              className="flex flex-col items-center gap-2 hover:scale-110 transition-transform duration-300 cursor-pointer"
            >
              <div className="w-16 h-16 md:w-20 md:h-20 bg-white/15 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/20">
                <svg className="w-10 h-10 md:w-12 md:h-12" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
                  <path d="M128 0C57.308 0 0 57.308 0 128s57.308 128 128 128 128-57.308 128-128S198.692 0 128 0z" fill="#3DDC84"/>
                  <path d="M92 100h72v76c0 4.4-3.6 8-8 8h-8v24c0 4.4-3.6 8-8 8s-8-3.6-8-8v-24h-8v24c0 4.4-3.6 8-8 8s-8-3.6-8-8v-24h-8c-4.4 0-8-3.6-8-8v-76zm-12 0c-4.4 0-8 3.6-8 8v40c0 4.4 3.6 8 8 8s8-3.6 8-8v-40c0-4.4-3.6-8-8-8zm96 0c-4.4 0-8 3.6-8 8v40c0 4.4 3.6 8 8 8s8-3.6 8-8v-40c0-4.4-3.6-8-8-8zM155.2 62.4l8.8-8.8c1.6-1.6 1.6-4 0-5.6s-4-1.6-5.6 0l-10 10C143.2 55.2 136 53.6 128 53.6s-15.2 1.6-20.4 4.4l-10-10c-1.6-1.6-4-1.6-5.6 0s-1.6 4 0 5.6l8.8 8.8C92.4 69.2 88 79.6 88 92h80c0-12.4-4.4-22.8-12.8-29.6zM112 80h-4v-4h4v4zm36 0h-4v-4h4v4z" fill="white"/>
                </svg>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Torn paper divider at bottom */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none z-30 transform translate-y-1">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 fill-[#1a0a0a]">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z"></path>
        </svg>
      </div>

      {/* Decorative stars */}
      <div className="absolute top-10 right-10 md:right-20 text-[#C93C3C] opacity-35 animate-pulse">
        <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
      <div className="absolute bottom-32 left-4 md:left-20 text-[#C93C3C] opacity-35 animate-pulse" style={{ animationDelay: '1s' }}>
        <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
    </section>
  );
};

export default About;
