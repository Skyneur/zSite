import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { citations } from './data/citations';

interface HeroSectionProps {
  scrollToNextSection: () => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ scrollToNextSection }) => {
  const { scrollY } = useScroll();
  const backgroundY = useTransform(scrollY, [0, 500], [0, 100]);
  const [currentCitationIndex, setCurrentCitationIndex] = useState(0);
  
  // Changer la citation toutes les 5 secondes
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentCitationIndex(prevIndex => 
        (prevIndex + 1) % citations.length
      );
    }, 5000);
    
    return () => clearInterval(interval);
  }, []);
  
  return (
    <motion.div 
      className="zone" 
      id="first"
      style={{ backgroundPositionY: backgroundY }}
    >
      <motion.div 
        id="info"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <motion.h1 
          id="name"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ 
            duration: 1.5,
            ease: "easeOut"
          }}
        >
          ZPROJECT
        </motion.h1>
        <AnimatePresence mode="wait">
          <motion.p 
            key={currentCitationIndex}
            id="slogan"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5 }}
          >
            "{citations[currentCitationIndex]}"
          </motion.p>
        </AnimatePresence>
      </motion.div>
      
      <motion.div 
        className="scroll-indicator"
        onClick={scrollToNextSection}
        animate={{ 
          y: [0, -8, 0]
        }}
        transition={{ 
          repeat: Infinity,
          duration: 2,
          ease: [0.4, 0.0, 0.6, 1],
          type: "keyframes"
        }}
      >
        <p>Découvrir</p>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M7 10L12 15L17 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </motion.div>
    </motion.div>
  );
};

HeroSection.displayName = 'HeroSection';

export default HeroSection;