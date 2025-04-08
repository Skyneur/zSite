import React, { useEffect, useState } from 'react';
import '../stylesheets/Page404.scss';

const Page404: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Animation d'entrée
    setTimeout(() => setIsVisible(true), 100);

    // Suivi de la souris avec un léger retard pour l'effet doux
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const goBack = () => {
    window.history.back();
  };

  const goHome = () => {
    window.location.href = '/';
  };

  return (
    <div className="page-404-container">
      {/* Effets de fond */}
      <div className="glow-effect glow-effect-1"></div>
      <div className="glow-effect glow-effect-2"></div>

      {/* Suivi de la souris */}
      <div 
        className="cursor-follower"
        style={{
          transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`,
          opacity: isVisible ? 0.15 : 0
        }}
      ></div>

      {/* Contenu principal */}
      <div className={`error-content ${isVisible ? 'visible' : ''}`}>
        <div className="error-code">404</div>
        <div className="error-message">Page non trouvée</div>
        <div className="error-description">
          La page que vous recherchez n'existe pas ou a été déplacée.<br /><br />
          <div style={{ fontStyle: 'italic', fontSize: 'smaller' }}>
          Si vous pensez que c'est une erreur contactez nôtre Support.
          </div>
        </div>
        
        <div className="buttons-container">
          <button className="return-button" onClick={goBack}>
            Revenir en lieu sûr
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 11H7.83L13.42 5.41L12 4L4 12L12 20L13.41 18.59L7.83 13H20V11Z" fill="currentColor"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Page404;