"use client";
import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useMotionValueEvent } from 'framer-motion';

const TagCard = ({ number, title, text, highlight, className, aosDelay, aosType, pathLength, containerRef }) => {
  const ref = useRef(null);
  const [isActive, setIsActive] = useState(false);

  useMotionValueEvent(pathLength, "change", (latest) => {
    if (!ref.current || !containerRef.current) return;

    const cardRect = ref.current.getBoundingClientRect();
    const containerRect = containerRef.current.getBoundingClientRect();

    const cardTopRelativeToContainer = cardRect.top - containerRect.top;
    const containerHeight = containerRect.height;

    // Trigger when the line tip is 50px into the card
    const triggerY = cardTopRelativeToContainer + 50;
    const lineTipY = latest * containerHeight;

    if (lineTipY >= triggerY && !isActive) {
      setIsActive(true);
    } else if (lineTipY < triggerY && isActive) {
      setIsActive(false);
    }
  });

  const variants = {
    'fade-left': { hidden: { opacity: 0, x: 80 }, visible: { opacity: 1, x: 0 } },
    'fade-right': { hidden: { opacity: 0, x: -80 }, visible: { opacity: 1, x: 0 } },
    'fade-up': { hidden: { opacity: 0, y: 60 }, visible: { opacity: 1, y: 0 } },
  };

  const animVariant = variants[aosType] || variants['fade-up'];

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      variants={animVariant}
      transition={{ duration: 0.7, delay: (aosDelay || 0) / 1000, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`w-72 sm:w-80 rounded-[2rem] p-2 relative flex flex-col items-center hover:scale-[1.02] transition-all duration-700 z-10 ${className} ${isActive
        ? 'bg-[#C93C3C] border border-red-500 shadow-[0_20px_50px_rgba(201,60,60,0.3)]'
        : 'bg-black/45 border border-red-950/40 shadow-[0_15px_40px_rgba(0,0,0,0.3)] hover:shadow-[0_20px_50px_rgba(201,60,60,0.15)]'
        }`}
    >
      {/* The hole punch */}
      <div className="w-5 h-5 bg-gradient-to-br from-red-900 to-red-950 rounded-full shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)] absolute top-4 border border-red-950 z-10 flex items-center justify-center">
        <div className="w-2 h-2 bg-black rounded-full opacity-40"></div>
      </div>

      {/* Inner container */}
      <div className={`w-full h-full rounded-[1.5rem] mt-8 p-8 flex flex-col min-h-[220px] transition-colors duration-700 ${isActive ? 'bg-red-950/40' : 'bg-black/25'
        }`}>
        <span className={`text-xl mb-2 font-serif italic transition-colors duration-700 ${isActive ? 'text-red-300' : 'text-red-900'
          }`}>{number}</span>

        <h3 className={`text-2xl mb-3 tracking-tight font-bold transition-colors duration-700 ${isActive ? 'text-white' : 'text-white/95'
          }`}>{title}</h3>

        <p className={`text-sm leading-relaxed transition-colors duration-700 ${isActive ? 'text-red-100' : 'text-gray-300'
          }`}>
          {text}
        </p>
        {highlight && (
          <p className={`mt-3 text-base font-bold tracking-wide transition-colors duration-700 ${isActive ? 'text-white' : 'text-[#C93C3C]'}`}>
            {highlight}
          </p>
        )}
      </div>
    </motion.div>
  );
};

const Expertise = () => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const pathLength = useSpring(scrollYProgress, { stiffness: 60, damping: 20, restDelta: 0.001 });

  return (
    <section
      id="education"
      ref={containerRef}
      className="bg-[#1a0a0a] pt-24 pb-32 px-6 md:px-12 w-full relative overflow-hidden font-sans bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:80px_80px]"
    >
      <div className="max-w-6xl mx-auto relative md:h-[1150px]">

        {/* Header Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="md:absolute top-10 left-0 md:w-[450px] z-20 mb-16 md:mb-0"
        >
          <div className="inline-block border border-red-900/30 rounded-full px-5 py-1.5 text-sm text-red-400 mb-8 shadow-sm bg-red-950/20 backdrop-blur-sm">
            Education &amp; Timeline
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl text-white leading-[1.1] mb-6 tracking-tight relative">
            My Academic Journey
            {/* Hand-drawn arrow */}
            <svg className="absolute -bottom-10 right-10 w-12 h-12 text-[#C93C3C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M4 4 Q 10 10 15 15 M 15 15 L 10 15 M 15 15 L 15 10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </h2>
          <p className="text-gray-400 text-base md:text-lg max-w-sm leading-relaxed">
            Eagerly pursuing engineering, combining theoretical knowledge with hands-on coding and development experience.
          </p>
        </motion.div>

        {/* Desktop SVG Animated Dashed Line */}
        <svg
          className="hidden md:block absolute top-0 left-0 w-full h-[1150px] pointer-events-none z-0"
          viewBox="0 0 1000 1150"
          preserveAspectRatio="none"
        >
          {/* Faint background path */}
          <path
            d="M 650,150 C 400,250 200,350 300,550 C 400,750 750,700 700,900"
            fill="none"
            stroke="#3a1a1a"
            strokeWidth="2"
            strokeDasharray="8 10"
          />

          {/* Mask to reveal the dashed path based on scroll */}
          <mask id="path-mask">
            <motion.path
              d="M 650,150 C 400,250 200,350 300,550 C 400,750 750,700 700,900"
              fill="none"
              stroke="white"
              strokeWidth="20"
              style={{ pathLength }}
            />
          </mask>

          {/* The actual dashed line that gets revealed */}
          <path
            d="M 650,150 C 400,250 200,350 300,550 C 400,750 750,700 700,900"
            fill="none"
            stroke="#C93C3C"
            strokeWidth="2"
            strokeDasharray="8 10"
            mask="url(#path-mask)"
            className="drop-shadow-[0_0_8px_rgba(201,60,60,0.5)]"
          />
        </svg>

        {/* Mobile Animated Vertical Dashed Line */}
        <svg
          className="md:hidden absolute top-0 left-[50%] -translate-x-1/2 w-4 h-[100%] pointer-events-none z-0"
          viewBox="0 0 4 100"
          preserveAspectRatio="none"
        >
          <path
            d="M 2,0 L 2,100"
            fill="none"
            stroke="#3a1a1a"
            strokeWidth="4"
            strokeDasharray="4 6"
            vectorEffect="non-scaling-stroke"
          />
          <mask id="path-mask-mobile">
            <motion.path
              d="M 2,0 L 2,100"
              fill="none"
              stroke="white"
              strokeWidth="4"
              style={{ pathLength }}
              vectorEffect="non-scaling-stroke"
            />
          </mask>
          <path
            d="M 2,0 L 2,100"
            fill="none"
            stroke="#C93C3C"
            strokeWidth="4"
            strokeDasharray="4 6"
            mask="url(#path-mask-mobile)"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* Cards Container */}
        <div className="flex flex-col gap-8 md:gap-12 items-center md:block relative z-10 w-full pt-4 md:pt-0 pb-12 md:pb-0">

          <TagCard
            //number="01"
            title="BTech in Computer &amp; Communication"
            text="NMAM Institute of Technology, Nitte (2024 - 2028). Currently building foundations in core computer science, communication engineering, and software systems."
            highlight="CGPA: 8.45"
            className="md:absolute md:top-[10px] md:right-[5%] lg:right-[10%] rotate-2 md:rotate-6"
            aosType="fade-left"
            aosDelay="100"
            pathLength={pathLength}
            containerRef={containerRef}
          />
          <TagCard
           // number="02"
            title="Karnataka State Board (12th)"
            text="Excel PU College (2022 - 2024). Completed Pre-University education with a strong focus on Physics, Chemistry, Mathematics, and Computer Science."
            highlight="Secured: 93%"
            className="md:absolute md:top-[420px] md:left-[5%] lg:left-[10%] -rotate-2 md:-rotate-6"
            aosType="fade-right"
            aosDelay="200"
            pathLength={pathLength}
            containerRef={containerRef}
          />

          <TagCard
           // number="03"
            title="CBSE Schooling (10th)"
            text="SDM CBSE School (2012 - 2022). Finished high school education under CBSE board, laying the groundwork for science and analytical thinking."
            highlight="Secured: 80.5%"
            className="md:absolute md:top-[740px] md:right-[5%] lg:right-[15%] rotate-1 md:rotate-3"
            aosType="fade-left"
            aosDelay="300"
            pathLength={pathLength}
            containerRef={containerRef}
          />

          {/* Hand-drawn end text removed */}
        </div>

      </div>
    </section>
  );
};

export default Expertise;
