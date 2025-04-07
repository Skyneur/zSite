import React, { FC, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Documentation, DocSection } from '../../documentation/types';

interface DocumentNavigationProps {
  currentDoc: Documentation;
  activeSection: string;
  setActiveSection: (section: string) => void;
}

const DocumentNavigation: FC<DocumentNavigationProps> = ({ 
  currentDoc, 
  activeSection,
  setActiveSection 
}) => {
  // Fonction pour obtenir toutes les sections et sous-sections dans l'ordre
  const getAllSections = (doc: Documentation): string[] => {
    const sections: string[] = [];
    
    doc.sections.forEach(section => {
      sections.push(section.title);
    });
    
    return sections;
  };
  
  const allSections = getAllSections(currentDoc);
  const currentIndex = allSections.findIndex(section => section === activeSection);
  
  const prevSection = currentIndex > 0 ? allSections[currentIndex - 1] : null;
  const nextSection = currentIndex < allSections.length - 1 ? allSections[currentIndex + 1] : null;

  // Fonction pour trouver le chemin de navigation (titre seulement)
  const getSectionTitle = (title: string): string => {
    return title;
  };

  if (!prevSection && !nextSection) return null;
  
  return (
    <motion.div 
      className="doc-navigation"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.5 }}
    >
      <div className="nav-container">
        {prevSection && (
          <motion.button 
            className="nav-button prev"
            onClick={() => setActiveSection(prevSection)}
            whileHover={{ x: -5 }}
            transition={{ duration: 0.2 }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M15 6L9 12L15 18" stroke="#FF3837" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <div className="nav-content">
              <span className="nav-label">Précédent</span>
              <span className="nav-title">{getSectionTitle(prevSection)}</span>
            </div>
          </motion.button>
        )}
        
        <div className="nav-spacer" />
        
        {nextSection && (
          <motion.button 
            className="nav-button next"
            onClick={() => setActiveSection(nextSection)}
            whileHover={{ x: 5 }}
            transition={{ duration: 0.2 }}
          >
            <div className="nav-content">
              <span className="nav-label">Suivant</span>
              <span className="nav-title">{getSectionTitle(nextSection)}</span>
            </div>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M9 6L15 12L9 18" stroke="#FF3837" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.button>
        )}
      </div>
    </motion.div>
  );
};

export default DocumentNavigation;