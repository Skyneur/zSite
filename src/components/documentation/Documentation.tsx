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
              
              <div className="subsections-grid">
                {section.subsections.map((subsection, index) => (
                  <motion.div 
                    className="subsection-card"
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    onClick={() => handleSubsectionClick(section.title, subsection.title)}
                  >
                    <h3>{subsection.title}</h3>
                    <p className="subsection-preview">
                      {typeof subsection.content === 'string' 
                        ? subsection.content
                            .replace(/^##.*$/gm, '') // Supprime les titres markdown
                            .replace(/\*\*/g, '')    // Supprime les caractères de gras
                            .replace(/`/g, '')       // Supprime les backticks
                            .split('\n\n')[0]        // Prend seulement le premier paragraphe
                            .substring(0, 100) + '...'
                        : 'Cliquez pour voir les détails'}
                    </p>
                    <div className="subsection-arrow">
                      <ArrowIcon />
                    </div>
                  </motion.div>
                ))}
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