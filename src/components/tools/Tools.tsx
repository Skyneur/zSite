import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import './Tools.scss';
import constructionImage from '../../assets/images/soon.png';

const Tools: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const goToHome = () => {
    window.location.href = '/';
  };

  return (
    <div id="tools-page">
      <motion.div 
        className="tools-coming-soon"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <span className="primary">///</span> NOS OUTILS
        </motion.h1>
        
        <motion.div 
          className="content-container"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="image-container">
            <img src={constructionImage} alt="Page en construction" />
          </div>
          
          <div className="message-container">
            <h2>Cette page sera bientôt disponible</h2>
            <p>Nous travaillons actuellement sur une suite d'outils innovants qui vous aideront à tirer le meilleur parti de nos services.</p>
            <p>Revenez nous voir très prochainement pour découvrir :</p>
            <ul>
              <li>Des outils d'analyse avancés</li>
              <li>Des interfaces de gestion intuitives</li>
              <li>Des assistants d'optimisation</li>
              <li>Et bien plus encore...</li>
            </ul>
          </div>
        </motion.div>
        
        {/* Place le bouton en dehors du conteneur de message pour une meilleure cohérence */}
        <motion.div
          className="back-button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={goToHome}
        >
          <span>Retour à l'accueil</span>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Tools;