"use client";
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only run on non-touch devices
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const onMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    // Event delegation to detect hover on interactive elements
    const handleMouseOver = (e) => {
      const target = e.target;
      const isInteractive = target.closest('a, button, input, textarea, select, label, [role="button"], .hover-target, svg, .cursor-pointer');
      if (isInteractive) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    document.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      document.removeEventListener('mouseover', handleMouseOver);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* Dynamic Theme Radial Glow Spotlight following cursor */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998] rounded-full mix-blend-screen"
        animate={{
          x: mousePosition.x - (isHovered ? 175 : 125),
          y: mousePosition.y - (isHovered ? 175 : 125),
          width: isHovered ? 350 : 250,
          height: isHovered ? 350 : 250,
          opacity: isHovered ? 0.7 : 0.45,
        }}
        transition={{ type: 'spring', stiffness: 250, damping: 25, mass: 0.2 }}
        style={{
          background: 'radial-gradient(circle, rgba(201, 60, 60, 0.4) 0%, rgba(201, 60, 60, 0.15) 45%, transparent 75%)',
          filter: 'blur(10px)',
        }}
      />
    </>
  );
};

export default CustomCursor;
