import React, { FC, useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import documentations from '../../documentation';
import { Documentation as DocType, DocSection } from '../../documentation/types';
import './Documentation.scss';
import { CodeIcon, ScrollIcon, ArrowIcon } from './DocIcons';
import CodeBlock from './CodeBlock';
import DocumentNavigation from './DocumentNavigation';

// Détection des appareils mobiles
const isMobile = () => {
  return window.innerWidth <= 768;
};

// Ajout de classes spéciales aux blocs de code longs
const wrapLongBlocks = (content: string) => {
  return content.replace(
    /```(lua|bash)([\s\S]*?)```/g, 
    (match, language, code) => {
      if (code.length > 500) { // Si le code est très long
        return `\`\`\`${language} long-code-block\n${code}\`\`\``;
      }
      return match;
    }
  );
};

// Ajoutez cette fonction pour obtenir différentes icônes selon le type d'item
const getIconPathForItem = (title: string) => {
  const lowercaseTitle = title.toLowerCase();
  
  if (lowercaseTitle === "séparateur" || lowercaseTitle === "ligne") {
    return "M5 12H19M5 12C3.89543 12 3 11.1046 3 10V6C3 4.89543 3.89543 4 5 4H19C20.1046 4 21 4.89543 21 6V10C21 11.1046 20.1046 12 19 12M5 12C3.89543 12 3 12.8954 3 14V18C3 19.1046 3.89543 20 5 20H19C20.1046 20 21 19.1046 21 18V14C21 12.8954 20.1046 12 19 12";
  }
  
  if (lowercaseTitle === "bouton") {
    return "M15 15l5-5l-5-5M4 12h16";
  }
  
  if (lowercaseTitle === "bouton lien") {
    // Utilisation du SVG personnalisé pour le bouton lien
    return "M5 10C3.61667 10 2.43767 9.51233 1.463 8.537C0.488334 7.56167 0.000667349 6.38267 6.82594e-07 5C-0.000665984 3.61733 0.487001 2.43833 1.463 1.463C2.439 0.487667 3.618 0 5 0H8C8.28333 0 8.521 0.0960001 8.713 0.288C8.905 0.48 9.00067 0.717333 9 1C8.99933 1.28267 8.90333 1.52033 8.712 1.713C8.52067 1.90567 8.28333 2.00133 8 2H5C4.16667 2 3.45833 2.29167 2.875 2.875C2.29167 3.45833 2 4.16667 2 5C2 5.83333 2.29167 6.54167 2.875 7.125C3.45833 7.70833 4.16667 8 5 8H8C8.28333 8 8.521 8.096 8.713 8.288C8.905 8.48 9.00067 8.71733 9 9C8.99933 9.28267 8.90333 9.52033 8.712 9.713C8.52067 9.90567 8.28333 10.0013 8 10H5ZM7 6C6.71667 6 6.47933 5.904 6.288 5.712C6.09667 5.52 6.00067 5.28267 6 5C5.99933 4.71733 6.09533 4.48 6.288 4.288C6.48067 4.096 6.718 4 7 4H13C13.2833 4 13.521 4.096 13.713 4.288C13.905 4.48 14.0007 4.71733 14 5C13.9993 5.28267 13.9033 5.52033 13.712 5.713C13.5207 5.90567 13.2833 6.00133 13 6H7ZM12 10C11.7167 10 11.4793 9.904 11.288 9.712C11.0967 9.52 11.0007 9.28267 11 9C10.9993 8.71733 11.0953 8.48 11.288 8.288C11.4807 8.096 11.718 8 12 8H15C15.8333 8 16.5417 7.70833 17.125 7.125C17.7083 6.54167 18 5.83333 18 5C18 4.16667 17.7083 3.45833 17.125 2.875C16.5417 2.29167 15.8333 2 15 2H12C11.7167 2 11.4793 1.904 11.288 1.712C11.0967 1.52 11.0007 1.28267 11 1C10.9993 0.717333 11.0953 0.48 11.288 0.288C11.4807 0.0960001 11.718 0 12 0H15C16.3833 0 17.5627 0.487667 18.538 1.463C19.5133 2.43833 20.0007 3.61733 20 5C19.9993 6.38267 19.5117 7.562 18.537 8.538C17.5623 9.514 16.3833 10.0013 15 10H12Z";
  }
  
  if (lowercaseTitle === "liste") {
    return "M8 6H21M8 12H21M8 18H21M3 6H3.01M3 12H3.01M3 18H3.01";
  }
  
  if (lowercaseTitle === "checkbox") {
    // Utilisation du SVG personnalisé pour la checkbox
    return "M6 8L9 11L17 3 M17 9V15C17 15.5304 16.7893 16.0391 16.4142 16.4142C16.0391 16.7893 15.5304 17 15 17H3C2.46957 17 1.96086 16.7893 1.58579 16.4142C1.21071 16.0391 1 15.5304 1 15V3C1 2.46957 1.21071 1.96086 1.58579 1.58579C1.96086 1.21071 2.46957 1 3 1H12";
  }
  
  if (lowercaseTitle === "slider") {
    // Utilisation du SVG personnalisé pour le slider
    return "M24 5H10.4297C10.3359 5.4375 10.1758 5.83984 9.94922 6.20703C9.72266 6.57422 9.44922 6.89063 9.12891 7.15625C8.80859 7.42187 8.44141 7.62891 8.02734 7.77734C7.61328 7.92578 7.1875 8 6.75 8C6.30469 8 5.87891 7.92578 5.47266 7.77734C5.06641 7.62891 4.70313 7.42187 4.38281 7.15625C4.0625 6.89063 3.78516 6.57422 3.55078 6.20703C3.31641 5.83984 3.15625 5.4375 3.07031 5H0V3.5H3.07031C3.16406 3.0625 3.32422 2.66016 3.55078 2.29297C3.77734 1.92578 4.05078 1.60937 4.37109 1.34375C4.69141 1.07813 5.05859 0.871094 5.47266 0.722656C5.88672 0.574219 6.3125 0.5 6.75 0.5C7.19531 0.5 7.62109 0.574219 8.02734 0.722656C8.43359 0.871094 8.79687 1.07813 9.11719 1.34375C9.4375 1.60937 9.71484 1.92578 9.94922 2.29297C10.1836 2.66016 10.3437 3.0625 10.4297 3.5H24V5ZM6.75 6.5C7.0625 6.5 7.35547 6.44141 7.62891 6.32422C7.90234 6.20703 8.14062 6.04688 8.34375 5.84375C8.54688 5.64062 8.70703 5.40234 8.82422 5.12891C8.94141 4.85547 9 4.5625 9 4.25C9 3.9375 8.94141 3.64453 8.82422 3.37109C8.70703 3.09766 8.54688 2.85938 8.34375 2.65625C8.14062 2.45312 7.90234 2.29297 7.62891 2.17578C7.35547 2.05859 7.0625 2 6.75 2C6.4375 2 6.14453 2.05859 5.87109 2.17578C5.59766 2.29297 5.35938 2.45312 5.15625 2.65625C4.95312 2.85938 4.79297 3.09766 4.67578 3.37109C4.55859 3.64453 4.5 3.9375 4.5 4.25C4.5 4.5625 4.55859 4.85547 4.67578 5.12891C4.79297 5.40234 4.95312 5.64062 5.15625 5.84375C5.35938 6.04688 5.59766 6.20703 5.87109 6.32422C6.14453 6.44141 6.4375 6.5 6.75 6.5Z";
  }
  
  if (lowercaseTitle === "liste de couleurs") {
    // Utilisation du SVG personnalisé pour la liste de couleurs
    return "M14.5 9C14.1022 9 13.7206 8.84196 13.4393 8.56066C13.158 8.27936 13 7.89782 13 7.5C13 7.10218 13.158 6.72064 13.4393 6.43934C13.7206 6.15804 14.1022 6 14.5 6C14.8978 6 15.2794 6.15804 15.5607 6.43934C15.842 6.72064 16 7.10218 16 7.5C16 7.89782 15.842 8.27936 15.5607 8.56066C15.2794 8.84196 14.8978 9 14.5 9ZM11.5 5C11.1022 5 10.7206 4.84196 10.4393 4.56066C10.158 4.27936 10 3.89782 10 3.5C10 3.10218 10.158 2.72064 10.4393 2.43934C10.7206 2.15804 11.1022 2 11.5 2C11.8978 2 12.2794 2.15804 12.5607 2.43934C12.842 2.72064 13 3.10218 13 3.5C13 3.89782 12.842 4.27936 12.5607 4.56066C12.2794 4.84196 11.8978 5 11.5 5ZM6.5 5C6.10218 5 5.72064 4.84196 5.43934 4.56066C5.15804 4.27936 5 3.89782 5 3.5C5 3.10218 5.15804 2.72064 5.43934 2.43934C5.72064 2.15804 6.10218 2 6.5 2C6.89782 2 7.27936 2.15804 7.56066 2.43934C7.84196 2.72064 8 3.10218 8 3.5C8 3.89782 7.84196 4.27936 7.56066 4.56066C7.27936 4.84196 6.89782 5 6.5 5ZM3.5 9C3.10218 9 2.72064 8.84196 2.43934 8.56066C2.15804 8.27936 2 7.89782 2 7.5C2 7.10218 2.15804 6.72064 2.43934 6.43934C2.72064 6.15804 3.10218 6 3.5 6C3.89782 6 4.27936 6.15804 4.56066 6.43934C4.84196 6.72064 5 7.10218 5 7.5C5 7.89782 4.84196 8.27936 4.56066 8.56066C4.27936 8.84196 3.89782 9 3.5 9ZM9 0C6.61305 0 4.32387 0.948211 2.63604 2.63604C0.948211 4.32387 0 6.61305 0 9C0 11.3869 0.948211 13.6761 2.63604 15.364C4.32387 17.0518 6.61305 18 9 18C9.39782 18 9.77936 17.842 10.0607 17.5607C10.342 17.2794 10.5 16.8978 10.5 16.5C10.5 16.11 10.35 15.76 10.11 15.5C9.88 15.23 9.73 14.88 9.73 14.5C9.73 14.1022 9.88804 13.7206 10.1693 13.4393C10.4506 13.158 10.8322 13 11.23 13H13C14.3261 13 15.5979 12.4732 16.5355 11.5355C17.4732 10.5979 18 9.32608 18 8C18 3.58 13.97 0 9 0Z";
  }
  
  // Icône par défaut pour Features et autres
  return "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253";
};

const Documentation: FC = () => {
  const [selectedDoc, setSelectedDoc] = useState<string>(documentations[0]?.id || '');
  const [expandedSections, setExpandedSections] = useState<{ [key: string]: boolean }>({});
  const [closingSections, setClosingSections] = useState<{ [key: string]: boolean }>({});
  const [activeSection, setActiveSection] = useState<string>('');
  const [activeSubsection, setActiveSubsection] = useState<string | null>(null);
  const [docSelectVisible, setDocSelectVisible] = useState<boolean>(false);
  const [docSelectExiting, setDocSelectExiting] = useState<boolean>(false);

  const currentDoc = documentations.find(doc => doc.id === selectedDoc);

  // Initialisation des sections à l'ouverture d'une documentation
  useEffect(() => {
    if (currentDoc && currentDoc.sections.length > 0) {
      const initialExpandedState: { [key: string]: boolean } = {};
      
      currentDoc.sections.forEach(section => {
        initialExpandedState[section.title] = false; // Modifier ici pour que ce soit false par défaut
      });
      
      setExpandedSections(initialExpandedState);
      setActiveSection(currentDoc.sections[0].title);
      setActiveSubsection(null);
    }
  }, [currentDoc]);

  // Ajustement du scroll lors du changement de section
  useEffect(() => {
    // Réinitialiser le scroll dans le contenu de la documentation
    const docContent = document.querySelector('.doc-content');
    if (docContent) {
      docContent.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
    
    // Réinitialiser également les scrollbars horizontales des blocs de code
    const codeBlocks = document.querySelectorAll('.code-content');
    codeBlocks.forEach(block => {
      if (block instanceof HTMLElement) {
        block.scrollTo({
          left: 0,
          behavior: 'smooth'
        });
      }
    });
    
    // Ajouter la classe 'scrollable' aux blocs de code qui sont plus larges que leur conteneur
    setTimeout(() => {
      document.querySelectorAll('.code-content').forEach(block => {
        if (block.scrollWidth > block.clientWidth) {
          block.classList.add('scrollable');
        } else {
          block.classList.remove('scrollable');
        }
      });
    }, 500); // Attendre que le rendu soit terminé
  }, [activeSection, activeSubsection]);

  // Basculer l'expansion d'une section
  const toggleSection = useCallback((sectionTitle: string) => {
    if (expandedSections[sectionTitle]) {
      // Si la section est actuellement ouverte, commencer le processus de fermeture
      setClosingSections(prev => ({
        ...prev,
        [sectionTitle]: true
      }));
      
      // Attendre que l'animation se termine avant de changer l'état réel
      setTimeout(() => {
        setExpandedSections(prev => ({
          ...prev,
          [sectionTitle]: false
        }));
        
        setClosingSections(prev => ({
          ...prev,
          [sectionTitle]: false
        }));
      }, 300); // 300ms = durée de l'animation
    } else {
      // Si la section est fermée, l'ouvrir immédiatement
      setExpandedSections(prev => ({
        ...prev,
        [sectionTitle]: true
      }));
    }
  }, [expandedSections]);

  // Gestion des clics sur les sections
  const handleSectionClick = useCallback((sectionTitle: string) => {
    setActiveSection(sectionTitle);
    setActiveSubsection(null);
    
    // Trouver la section correspondante
    const section = currentDoc?.sections.find(s => s.title === sectionTitle);
    
    // Si la section existe et a des sous-sections, basculer son état d'expansion
    if (section && section.subsections && section.subsections.length > 0) {
      setExpandedSections(prev => {
        const newState = { ...prev };
        // Fermer toutes les autres sections
        Object.keys(newState).forEach(key => {
          if (key !== sectionTitle) newState[key] = false;
        });
        // Inverser l'état de la section cliquée
        newState[sectionTitle] = !prev[sectionTitle];
        return newState;
      });
    } else {
      // Si la section n'a pas de sous-sections, fermer toutes les sections
      setExpandedSections(prev => {
        const newState = { ...prev };
        Object.keys(newState).forEach(key => {
          newState[key] = false;
        });
        return newState;
      });
    }
  }, [currentDoc]);

  // Gestion des clics sur les sous-sections
  const handleSubsectionClick = useCallback((sectionTitle: string, subsectionTitle: string) => {
    setActiveSection(sectionTitle);
    setActiveSubsection(subsectionTitle);
    
    // Ouvrir la section parente et fermer les autres
    setExpandedSections(prev => {
      const newState = { ...prev };
      Object.keys(newState).forEach(key => {
        newState[key] = key === sectionTitle;
      });
      return newState;
    });
  }, []);

  // Basculer la visibilité du sélecteur de documentation
  const toggleDocSelect = useCallback(() => {
    if (docSelectVisible) {
      // Si le sélecteur est visible, on commence l'animation de sortie
      setDocSelectExiting(true);
      
      // Puis on le cache réellement après l'animation
      setTimeout(() => {
        setDocSelectVisible(false);
        setDocSelectExiting(false);
      }, 300); // Durée de l'animation
    } else {
      // Si le sélecteur est caché, on l'affiche immédiatement
      setDocSelectVisible(true);
    }
  }, [docSelectVisible]);

  // Ajoutez un nouveau useEffect pour gérer l'ouverture automatique des menus
  // lorsqu'une section ou sous-section est active
  useEffect(() => {
    if (!currentDoc) return;
    
    // Créer une copie de l'état actuel
    const updatedExpandedState = { ...expandedSections };
    
    // Parcourir toutes les sections
    currentDoc.sections.forEach(section => {
      // Si cette section est la section active et qu'elle a des sous-sections, l'ouvrir
      if (section.title === activeSection && section.subsections && section.subsections.length > 0) {
        updatedExpandedState[section.title] = true;
      } 
      // Si une sous-section de cette section est active, ouvrir cette section
      else if (activeSubsection && section.subsections?.some(sub => sub.title === activeSubsection)) {
        updatedExpandedState[section.title] = true;
      } 
      // Sinon, fermer la section (sauf si c'est la section active)
      else if (section.title !== activeSection) {
        updatedExpandedState[section.title] = false;
      }
    });
    
    // Mettre à jour l'état uniquement si quelque chose a changé
    // pour éviter les rendus inutiles
    if (JSON.stringify(updatedExpandedState) !== JSON.stringify(expandedSections)) {
      setExpandedSections(updatedExpandedState);
    }
  }, [activeSection, activeSubsection, currentDoc, expandedSections]);

  // Rendu du menu gauche
  const renderLeftMenu = () => {
    if (!currentDoc) return null;

    return (
      <>
        <div className="div">
          <div className="text-wrapper">{currentDoc.name}</div>
          <div className="text-wrapper-2">Version {currentDoc.version}</div>
          <div className="mingcute-code-line">
            <CodeIcon />
          </div>
          <div 
            className={`uil-scroll ${currentDoc ? 'has-docs' : ''}`} 
            onClick={toggleDocSelect}
          >
            <ScrollIcon />
          </div>
        </div>
        
        <motion.div 
          className="rectangle"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        />
        
        {(docSelectVisible || docSelectExiting) && (
          <div className={`doc-selector ${docSelectVisible && !docSelectExiting ? 'entering' : 'exiting'}`}>
            {documentations.map((doc, index) => (
              <div 
                key={index}
                className={`doc-item ${doc.id === selectedDoc ? 'active' : ''}`}
                onClick={() => {
                  setSelectedDoc(doc.id);
                  toggleDocSelect(); // Utiliser toggleDocSelect au lieu de setDocSelectVisible(false)
                }}
              >
                <span>{doc.name}</span>
              </div>
            ))}
          </div>
        )}
        
        <div className="group-2">
          {currentDoc.sections.map((section, index) => {
            const isExpanded = expandedSections[section.title];
            const isClosing = closingSections[section.title];
            const isActive = activeSection === section.title && !activeSubsection;
            const hasActiveSubsection = section.subsections?.some(sub => sub.title === activeSubsection);
            
            // Un style de base commun pour tous les boutons principaux, qu'ils aient des sous-sections ou non
            return (
              <div className={`section-container ${isExpanded ? 'expanded' : ''} ${isClosing ? 'closing' : ''}`} key={index}>
                <div 
                  className={`div-3 ${isActive ? 'active' : ''} ${hasActiveSubsection ? 'has-active-subsection' : ''}`}
                  onClick={() => handleSectionClick(section.title)}
                >
                  <div className="text-wrapper-3">{section.title}</div>
                  {section.subsections && section.subsections.length > 0 && (
                    <div 
                      className="weui-arrow-filled"
                      style={{ transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)' }}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSection(section.title);
                      }}
                    >
                      <ArrowIcon />
                    </div>
                  )}
                </div>
                
                {/* Affichage conditionnel des sous-sections */}
                {section.subsections && section.subsections.length > 0 && (isExpanded || isClosing) && (
                  <div className={`div-4 ${isClosing ? 'closing' : ''}`}>
                    <div className="overlap-group">
                      {section.subsections.map((subsection, subIndex) => {
                        const isSubActive = activeSubsection === subsection.title;
                        
                        return (
                          <div 
                            className={`div-wrapper-${subIndex + 2} ${isSubActive ? 'active' : ''}`}
                            key={subIndex}
                            onClick={() => handleSubsectionClick(section.title, subsection.title)}
                          >
                            <div className={`text-wrapper-${isSubActive ? '6' : '5'}`}>
                              {subsection.title}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </>
    );
  };

  // Stylisation du texte dans le contenu
  const stylizeText = (text: string) => {
    // Fonction pour créer des éléments DOM sécurisés
    const createSafeMarkup = (htmlContent: string) => {
      const div = document.createElement('div');
      div.innerHTML = htmlContent;
      return div.innerHTML;
    };
    
    // Créer un conteneur temporaire pour manipuler le HTML
    const tempDiv = document.createElement('div');
    
    // Convertir le markdown en HTML basique
    let htmlContent = text
      // Remplacement des liens YouTube avec un placeholder personnalisé
      .replace(
        /\[([^\]]+)\]\((https:\/\/(?:www\.)?youtu(?:be\.com\/watch\?v=|\.be\/)[\w\-?&=.]+)\)/g,
        '<span class="youtube-link-placeholder" data-label="$1" data-url="$2">[$1]($2)</span>'
      )
      // Autres liens (doit être fait avant le formatage italique/gras pour éviter les conflits)
      .replace(
        /\[([^\]]+)\]\(([^)]+)\)/g,
        '<a href="$2" target="_blank" rel="noopener noreferrer" class="doc-link">$1</a>'
      )
      // Texte gras
      .replace(/\*\*(.*?)\*\*/g, '<span class="text-wrapper-6">$1</span>')
      // Texte italique (deux variantes)
      .replace(/\*(.*?)\*/g, '<span class="text-wrapper-8">$1</span>')
      .replace(/_(.*?)_/g, '<span class="text-wrapper-8">$1</span>')
      // Code inline
      .replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
    
    // Appliquer le HTML au div temporaire
    tempDiv.innerHTML = htmlContent;
    
    // Traiter spécifiquement les placeholders YouTube
    const youtubeLinks = tempDiv.querySelectorAll('.youtube-link-placeholder');
    youtubeLinks.forEach(link => {
      if (link instanceof HTMLElement) {
        const label = link.getAttribute('data-label');
        const url = link.getAttribute('data-url');
        
        if (label && url) {
          // Créer un vrai lien à la place du placeholder
          const a = document.createElement('a');
          a.href = url;
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          a.className = 'doc-link youtube-link';
          a.textContent = label;
          
          // Remplacer le placeholder par le lien
          if (link.parentNode) {
            link.parentNode.replaceChild(a, link);
          }
        }
      }
    });
    
    // Récupérer le HTML modifié
    return tempDiv.innerHTML;
  };

  // Rendu du contenu stylisé
  const renderStylizedContent = (content: string) => {
    // Division du contenu en sections
    const splitSections = (content: string) => {
      const result = [];
      let currentSection = '';
      let inCodeBlock = false;
      
      // Diviser le contenu ligne par ligne
      const lines = content.split('\n');
      
      for (const line of lines) {
        // Vérifier si nous entrons ou sortons d'un bloc de code
        if (line.startsWith('```')) {
          inCodeBlock = !inCodeBlock;
          currentSection += line + '\n';
        } 
        // Si la ligne est vide et que nous ne sommes pas dans un bloc de code, c'est une nouvelle section
        else if (line.trim() === '' && !inCodeBlock) {
          if (currentSection.trim() !== '') {
            result.push(currentSection.trim());
          }
          currentSection = '';
        } 
        // Sinon, ajouter la ligne à la section en cours
        else {
          currentSection += line + '\n';
        }
      }
      
      // Ajouter la dernière section si elle n'est pas vide
      if (currentSection.trim() !== '') {
        result.push(currentSection.trim());
      }
      
      return result;
    };

    const sections = splitSections(content);
    
    return sections.map((section, index) => {
      // Gérer les sections avec des listes imbriquées et des tabulations (commençant par >)
      if (section.match(/^\s*>/m)) {
        // Séparation des lignes
        const lines = section.split('\n');
        
        // Structure pour contenir nos éléments imbriqués
        const nestedContent = [];
        
        // Variables pour construire la structure imbriquée
        let currentNestingLevel = 0;
        let currentItem = null;
        
        for (let i = 0; i < lines.length; i++) {
          const line = lines[i];
          
          // Ligne commençant par "> - " (élément de liste imbriqué)
          if (line.trim().startsWith('> - ')) {
            // Si on avait déjà un item en cours, on le sauvegarde
            if (currentItem) {
              nestedContent.push(currentItem);
            }
            
            // Créer un nouvel élément de liste
            currentItem = {
              type: 'list-item',
              content: line.trim().replace(/^> - /, ''),
              level: 1
            };
          }
          // Ligne commençant simplement par ">" (texte indenté)
          else if (line.trim().startsWith('> ')) {
            const textContent = line.trim().replace(/^> /, '');
            
            // Si on a déjà un item en cours, on ajoute à son contenu
            if (currentItem) {
              currentItem.content += ' ' + textContent;
            } else {
              // Sinon on crée un nouvel item
              currentItem = {
                type: 'tabbed-text',
                content: textContent,
                level: 1
              };
            }
          }
          // Ligne normale (qui n'est pas une indentation)
          else if (line.trim() !== '') {
            // Si on avait un item en cours, on le sauvegarde
            if (currentItem) {
              nestedContent.push(currentItem);
              currentItem = null;
            }
            
            // Ajouter la ligne comme un élément normal
            nestedContent.push({
              type: 'text',
              content: line.trim(),
              level: 0
            });
          }
        }
        
        // Ne pas oublier le dernier élément s'il existe
        if (currentItem) {
          nestedContent.push(currentItem);
        }
        
        // Restituer la structure
        return (
          <div key={index} className="tabbed-content-container">
            {nestedContent.map((item, itemIndex) => {
              // Styliser le contenu du texte
              const styledContent = stylizeText(item.content);
              
              if (item.type === 'list-item') {
                return (
                  <div key={itemIndex} className="tabbed-list-item">
                    <span className="bullet">•</span>
                    <span dangerouslySetInnerHTML={{ __html: styledContent }} />
                  </div>
                );
              } else if (item.type === 'tabbed-text') {
                return (
                  <div key={itemIndex} className="tabbed-text">
                    <span dangerouslySetInnerHTML={{ __html: styledContent }} />
                  </div>
                );
              } else {
                return (
                  <p key={itemIndex} className="normal-text" dangerouslySetInnerHTML={{ __html: styledContent }} />
                );
              }
            })}
          </div>
        );
      }
      
      // Traitement des titres avec ## (h2)
      if (section.startsWith('##') && !section.startsWith('###')) {
        const titleContent = section.replace(/^##\s+/, '').trim();
        // Traitement spécial pour les éléments de formatage dans les titres
        const styledTitle = titleContent
          .replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>')
          .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
          .replace(/\*(.*?)\*/g, '<em>$1</em>');
          
        return (
          <h2 key={index} className="text-wrapper-4" dangerouslySetInnerHTML={{ 
            __html: styledTitle 
          }} />
        );
      }
      
      // Traitement des titres avec ### (h3)
      if (section.startsWith('###') && !section.startsWith('####')) {
        const titleContent = section.replace(/^###\s+/, '').trim();
        // Traitement spécial pour les éléments de formatage dans les titres
        const styledTitle = titleContent
          .replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>')
          .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
          .replace(/\*(.*?)\*/g, '<em>$1</em>');
          
        return (
          <h3 key={index} className="text-wrapper-5" dangerouslySetInnerHTML={{ 
            __html: styledTitle 
          }} />
        );
      }

      // Traitement des titres avec #### (h4)
      if (section.startsWith('####')) {
        const titleContent = section.replace(/^####\s+/, '').trim();
        // Traitement spécial pour les éléments de formatage dans les titres
        const styledTitle = titleContent
          .replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>')
          .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
          .replace(/\*(.*?)\*/g, '<em>$1</em>');
          
        return (
          <h4 key={index} className="text-wrapper-7" dangerouslySetInnerHTML={{ 
            __html: styledTitle 
          }} />
        );
      }
      
      // Traitement des séparateurs horizontaux
      if (section.trim() === '---') {
        return <hr key={index} className="doc-separator" />;
      }
      
      // Traitement des listes à puces standard (non imbriquées)
      if (section.trim().match(/^\s*-\s+/)) {
        const listItems = section.split('\n').filter(line => line.trim() !== '');
        return (
          <ul key={index} className="doc-list">
            {listItems.map((item, itemIndex) => (
              <li key={itemIndex} className="doc-list-item">
                <span dangerouslySetInnerHTML={{ 
                  __html: stylizeText(item.replace(/^\s*-\s+/, '')) 
                }} />
              </li>
            ))}
          </ul>
        );
      }
      
      // Traitement des blocs de code
      if (section.startsWith('```')) {
        const matches = section.match(/```(\w+)\s*([\s\S]*?)```/);
        if (matches && matches.length > 2) {
          const language = matches[1];
          const code = matches[2].trim();
          
          return (
            <CodeBlock 
              key={index}
              language={language}
              fileName={`${language}`}
              code={code}
            />
          );
        }
        return null;
      }
      
      // Paragraphes normaux
      return (
        <p key={index} className="les-notifications-de" dangerouslySetInnerHTML={{ 
          __html: '<span class="span">' + stylizeText(section) + '</span>' 
        }} />
      );
    });
  };

  // Récupération du contenu actif (section ou sous-section)
  const getCurrentContent = () => {
    if (!currentDoc) return null;
    
    // Si une sous-section est active, l'afficher
    if (activeSubsection) {
      for (const section of currentDoc.sections) {
        if (section.subsections) {
          const subsection = section.subsections.find(sub => sub.title === activeSubsection);
          if (subsection) {
            return renderSection(subsection, 2);
          }
        }
      }
    }
    
    // Si c'est la section "Items" et qu'aucune sous-section n'est sélectionnée, afficher toutes les sous-sections
    const section = currentDoc.sections.find(s => s.title === activeSection);
    if (section) {
      if (section.title === "Items" && !activeSubsection && section.subsections) {
        return (
          <motion.div
            className="doc-section"
            key={section.title}
            id={`section-${section.title.replace(/\s+/g, '-').toLowerCase()}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <motion.h1 
              className="text-wrapper-3"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >{section.title}</motion.h1>
            
            <motion.div 
              className="section-content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              {typeof section.content === 'string' ? (
                renderStylizedContent(section.content)
              ) : (
                section.content
              )}
              
              <div className="items-list">
                {section.subsections.map((subsection, index) => {
                  // Extraction d'une description plus significative pour chaque sous-section
                  let description = '';
                  if (typeof subsection.content === 'string') {
                    // Supprime les titres markdowns et récupère le premier paragraphe descriptif
                    const cleanedContent = subsection.content
                      .replace(/^#{1,6}\s+.*$/gm, '')  // Supprime tous les titres markdown
                      .replace(/\*\*/g, '')            // Supprime le formatage gras
                      .replace(/`/g, '')               // Supprime les backticks
                      .trim();
                      
                    // Diviser en paragraphes et prendre le premier paragraphe non vide
                    const paragraphs = cleanedContent.split(/\n\n+/);
                    for (const para of paragraphs) {
                      const trimmed = para.trim();
                      if (trimmed && !trimmed.startsWith('##')) {
                        description = trimmed.substring(0, 100);
                        if (trimmed.length > 100) description += '...';
                        break;
                      }
                    }
                  }
                  
                  return (
                    <motion.div 
                      className="item-row"
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + index * 0.05 }}
                      onClick={() => handleSubsectionClick(section.title, subsection.title)}
                    >
                      <div className="item-icon">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" 
                          stroke="#FF3837" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d={getIconPathForItem(subsection.title)} />
                        </svg>
                      </div>
                      <div className="item-details">
                        <h3>{subsection.title}</h3>
                        <p>{description || "Cliquez pour voir les détails"}</p>
                      </div>
                      <div className="item-arrow">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M11.3333 8.00002V12.6667C11.3333 13.0203 11.1929 13.3594 10.9428 13.6095C10.6928 13.8595 10.3536 14 10 14H3.33333C2.97971 14 2.64057 13.8595 2.39052 13.6095C2.14048 13.3594 2 13.0203 2 12.6667V6.00002C2 5.64641 2.14048 5.30726 2.39052 5.05721C2.64057 4.80716 2.97971 4.66669 3.33333 4.66669H8" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M9.33334 2H14V6.66667" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M6 10L14 2" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        );
      }
      
      // Pour les autres sections, rendu normal
      return renderSection(section, 1);
    }
    
    return null;
  };

  // Rendu d'une section ou sous-section
  const renderSection = (section: DocSection, level = 1) => {
    const processedContent = typeof section.content === 'string' 
      ? wrapLongBlocks(section.content) 
      : section.content;

    return (
      <motion.div
        className="doc-section"
        key={section.title}
        id={`section-${section.title.replace(/\s+/g, '-').toLowerCase()}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5 }}
      >
        <motion.h1 
          className="text-wrapper-3"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >{section.title}</motion.h1>
        <motion.div
          className="section-content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          {typeof processedContent === 'string' ? (
            renderStylizedContent(processedContent)
          ) : (
            processedContent
          )}
        </motion.div>
      </motion.div>
    );
  };

  // Rendu du fil d'Ariane
  const renderBreadcrumb = () => {
    if (!currentDoc) return null;

    // Trouver la section parente de la sous-section active
    let parentSection: DocSection | undefined;
    if (activeSubsection) {
      parentSection = currentDoc.sections.find(section => 
        section.subsections?.some(sub => sub.title === activeSubsection)
      );
    }

    return (
      <motion.div
        className="breadcrumb"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="text-wrapper">{currentDoc.name}</div>
        <div className="weui-arrow-filled"><ArrowIcon /></div>
        
        {parentSection && activeSubsection && (
          <>
            <div 
              className="text-wrapper clickable" 
              onClick={() => parentSection && handleSectionClick(parentSection.title)}
            >
              {parentSection.title}
            </div>
            <div className="weui-arrow-filled"><ArrowIcon /></div>
          </>
        )}
        
        <motion.div 
          className="text-wrapper-2"
          key={activeSubsection || activeSection}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {activeSubsection || activeSection}
        </motion.div>
      </motion.div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      id="documentation"
    >
      <div className="doc-container">
        <motion.div
          initial={{ x: -30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="frame left-panel"
        >
          {renderLeftMenu()}
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="doc-content"
        >
          {currentDoc ? (
            <div className="content-frame">
              {renderBreadcrumb()}
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeSection}-${activeSubsection || ''}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="doc-main"
                >
                  {getCurrentContent()}
                  
                  {currentDoc && (
                    <DocumentNavigation 
                      currentDoc={currentDoc}
                      activeSection={activeSubsection || activeSection}
                      setActiveSection={(section) => {
                        // Vérifier si c'est une sous-section
                        const isSubsection = currentDoc.sections.some(s => 
                          s.subsections?.some(sub => sub.title === section)
                        );
                        
                        if (isSubsection) {
                          // Trouver la section parente
                          const parent = currentDoc.sections.find(s => 
                            s.subsections?.some(sub => sub.title === section)
                          );
                          
                          if (parent) {
                            setActiveSection(parent.title);
                            setActiveSubsection(section);
                          }
                        } else {
                          setActiveSection(section);
                          setActiveSubsection(null);
                        }
                      }}
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          ) : (
            <motion.div
              className="no-doc-selected"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <h2>Sélectionnez une documentation</h2>
            </motion.div>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Documentation;