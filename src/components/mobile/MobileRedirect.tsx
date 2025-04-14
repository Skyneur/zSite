import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import './MobileRedirect.scss';
import logoImage from '../../assets/images/logo.svg';

const MobileRedirect: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="mobile-redirect">
      <motion.div 
        className="mobile-content"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div 
          className="logo-container"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <img src={logoImage} alt="Logo ZProject" />
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          Version <span className="primary">desktop</span> requise
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          Notre site contient des fonctionnalités avancées qui ne sont pas adaptées aux appareils mobiles.
        </motion.p>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="suggestion"
        >
          Veuillez visiter notre site sur un ordinateur pour une expérience optimale.
        </motion.p>
        
        <motion.div
          className="desktop-image"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512">
            <path fill="currentColor" d="M128 32C92.7 32 64 60.7 64 96V352h64V96H512V352h64V96c0-35.3-28.7-64-64-64H128zM19.2 384C8.6 384 0 392.6 0 403.2C0 445.6 34.4 480 76.8 480H563.2c42.4 0 76.8-34.4 76.8-76.8c0-10.6-8.6-19.2-19.2-19.2H19.2z"/>
          </svg>
        </motion.div>
        
        <motion.div
          className="contact-info"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.2 }}
        >
          <p>Pour toute question, contactez-nous sur:</p>
          <a 
            href="https://discord.gg/zproject" 
            target="_blank" 
            rel="noopener noreferrer"
            className="discord-button"
          >
            Discord ZProject
          </a>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default MobileRedirect;