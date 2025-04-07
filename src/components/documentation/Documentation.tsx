import React, { FC, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import documentations from '../../documentation';
import { DocSection } from '../../documentation/types';
import './Documentation.scss';
import { CodeIcon, ScrollIcon, ArrowIcon } from './DocIcons';
import CodeBlock from './CodeBlock';
import DocumentNavigation from './DocumentNavigation';

// Ajoutez cette fonction pour détecter les appareils mobiles
const isMobile = () => {
  return window.innerWidth <= 768;
};

// Ajoutez cette fonction près du début du fichier, après les imports
const wrapLongBlocks = (content: string) => {
  // Ajouter des classes spéciales aux blocs de code particulièrement longs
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
  const [selectedDoc, setSelectedDoc] = useState(documentations[0]?.id || '');
  const [expandedSections, setExpandedSections] = useState<{ [key: string]: boolean }>({});
  const [activeSection, setActiveSection] = useState<string>('');
  const [activeSubsection, setActiveSubsection] = useState<string | null>(null);
  const [docSelectVisible, setDocSelectVisible] = useState(false);

  const currentDoc = documentations.find(doc => doc.id === selectedDoc);

  useEffect(() => {
    if (currentDoc && currentDoc.sections.length > 0) {
      const initialExpandedState: { [key: string]: boolean } = {};
      
      currentDoc.sections.forEach(section => {
        initialExpandedState[section.title] = true; // Toujours montrer les sous-sections
      });
      
      setExpandedSections(initialExpandedState);
      setActiveSection(currentDoc.sections[0].title);
      setActiveSubsection(null); // Réinitialiser la sous-section active
    }
  }, [currentDoc]);

  useEffect(() => {
    // Ajuster le scroll au changement de section sur mobile
    if (isMobile()) {
      const docContent = document.querySelector('.doc-content');
      if (docContent) {
        docContent.scrollTo(0, 0);
      }
    }
  }, [activeSection, activeSubsection]);

  const toggleSection = (sectionTitle: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionTitle]: !prev[sectionTitle]
    }));
  };

  const handleSectionClick = (sectionTitle: string) => {
    setActiveSection(sectionTitle);
    setActiveSubsection(null); // Désactiver la sous-section quand on clique sur une section
  };

  const handleSubsectionClick = (sectionTitle: string, subsectionTitle: string) => {
    setActiveSection(sectionTitle);
    setActiveSubsection(subsectionTitle);
  };

  const findActiveSubsection = (section: DocSection): boolean => {
    if (section.title === activeSection) {
      return true;
    }
    if (section.subsections && activeSubsection) {
      return section.subsections.some(subsection => subsection.title === activeSubsection);
    }
    return false;
  };

  const toggleDocSelect = () => {
    setDocSelectVisible(!docSelectVisible);
  };

  const renderLeftMenu = () => {
    if (!currentDoc) return null;

    return (
      <div className="frame left-panel">
        <div className="div">
          <div className="text-wrapper">{currentDoc.name}</div>
          <div className="text-wrapper-2">Version {currentDoc.version}</div>
          <div className="mingcute-code-line">
            <CodeIcon />
          </div>
          <div className="uil-scroll" onClick={toggleDocSelect}>
            <ScrollIcon />
          </div>
        </div>
        
        <div className="rectangle" />
        
        {docSelectVisible && (
          <div className="doc-selector">
            {documentations.map(doc => (
              <div 
                key={doc.id} 
                className={`doc-item ${doc.id === selectedDoc ? 'active' : ''}`}
                onClick={() => {
                  setSelectedDoc(doc.id);
                  setDocSelectVisible(false);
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
            const isActive = activeSection === section.title && !activeSubsection;
            const hasActiveSubsection = section.subsections?.some(sub => sub.title === activeSubsection);
            
            if (section.subsections && section.subsections.length > 0) {
              return (
                <div className={`section-container ${isExpanded ? 'expanded' : ''}`} key={index}>
                  <div 
                    className={`div-3 ${isActive ? 'active' : ''} ${hasActiveSubsection ? 'has-active-subsection' : ''}`}
                    onClick={() => {
                      handleSectionClick(section.title);
                      // Ne pas fermer automatiquement pour garder les sous-sections visibles
                    }}
                  >
                    <div className="text-wrapper-3">{section.title}</div>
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
                  </div>
                  
                  {isExpanded && section.subsections && (
                    <div className="div-4">
                      <div className="overlap-group">
                        {section.subsections.map((subsection, subIndex) => {
                          const isSubActive = activeSubsection === subsection.title;
                          
                          return (
                            <div 
                              className={`div-wrapper-2 ${isSubActive ? 'active' : ''}`} // Utiliser toujours div-wrapper-2 pour la cohérence
                              key={subIndex}
                              onClick={() => handleSubsectionClick(section.title, subsection.title)}
                            >
                              <div className={`text-wrapper-${isSubActive ? '6' : '5'}`}>{subsection.title}</div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            }
            
            return (
              <div 
                className={`div-wrapper ${isActive ? 'active' : ''}`}
                key={index}
                onClick={() => handleSectionClick(section.title)}
              >
                <div className="text-wrapper-3">{section.title}</div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const stylizeText = (text: string) => {
    // Liens Markdown [texte](url)
    text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="doc-link">$1</a>');
    
    // Texte en gras avec **
    text = text.replace(/\*\*(.*?)\*\*/g, '<span class="text-wrapper-6">$1</span>');
    
    // Texte en italique avec * et _
    text = text.replace(/\*(.*?)\*/g, '<span class="text-wrapper-8">$1</span>');
    text = text.replace(/_(.*?)_/g, '<span class="text-wrapper-8">$1</span>');
    
    // Code inline avec `
    text = text.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
    
    // Gérer les lignes tabées (indentées)
    text = text.replace(/^(\s{2,}|\t)(.+)$/gm, '<div class="tabbed-content">$2</div>');
    
    return text;
  };

  const renderStylizedContent = (content: string) => {
    // Divisez le contenu en sections tout en préservant les blocs de code et autres éléments
    const splitSections = (content: string) => {
      const result = [];
      let currentSection = '';
      let inCodeBlock = false;
      let inQuoteBlock = false;
      let currentQuote = '';
      
      // Diviser le contenu ligne par ligne
      const lines = content.split('\n');
      
      for (const line of lines) {
        // Vérifier si nous entrons ou sortons d'un bloc de code
        if (line.startsWith('```')) {
          if (inQuoteBlock) {
            // Terminer le bloc de citation avant de commencer le bloc de code
            if (currentQuote.trim() !== '') {
              result.push(currentQuote.trim());
            }
            inQuoteBlock = false;
            currentQuote = '';
          }
          
          inCodeBlock = !inCodeBlock;
          currentSection += line + '\n';
        } 
        // Gérer les lignes de citation
        else if (line.startsWith('> ') && !inCodeBlock) {
          if (!inQuoteBlock) {
            // Commencer un nouveau bloc de citation
            if (currentSection.trim() !== '') {
              result.push(currentSection.trim());
            }
            currentSection = '';
            inQuoteBlock = true;
            currentQuote = '> ' + line.substring(2) + '\n';
          } else {
            // Continuer le bloc de citation existant
            currentQuote += line.substring(2) + '\n';
          }
        }
        // Si la ligne est vide et que nous ne sommes pas dans un bloc de code
        else if (line.trim() === '' && !inCodeBlock) {
          if (inQuoteBlock) {
            // Terminer le bloc de citation
            if (currentQuote.trim() !== '') {
              result.push(currentQuote.trim());
            }
            inQuoteBlock = false;
            currentQuote = '';
          } else {
            if (currentSection.trim() !== '') {
              result.push(currentSection.trim());
            }
            currentSection = '';
          }
        } 
        // Sinon, ajouter la ligne à la section en cours
        else {
          if (inQuoteBlock) {
            currentQuote += line + '\n';
          } else {
            currentSection += line + '\n';
          }
        }
      }
      
      // Ajouter la dernière section ou citation si elle n'est pas vide
      if (inQuoteBlock && currentQuote.trim() !== '') {
        result.push(currentQuote.trim());
      } else if (currentSection.trim() !== '') {
        result.push(currentSection.trim());
      }
      
      return result;
    };

    const sections = splitSections(content);
    
    return sections.map((section, index) => {
      // Gérer spécifiquement les listes imbriquées avec '>'
      if (section.match(/^\s*>/m)) {
        // Séparer la section en lignes
        const lines = section.split('\n');
        let nestedList: Array<{indent: number, type: string, content: string}> = [];
        let currentIndent = 0;
        let currentType = '';
        let currentContent: string[] = []; // Ajout du type explicite ici

        for (let i = 0; i < lines.length; i++) {
          const line = lines[i].trim();
          
          // Détecter les lignes avec '>' pour les éléments imbriqués
          if (line.startsWith('> - ')) {
            // Nouvel élément de liste imbriqué
            if (currentContent.length > 0) {
              nestedList.push({
                indent: currentIndent,
                type: currentType,
                content: currentContent.join(' ')
              });
              currentContent = [];
            }
            currentIndent = 1; // niveau d'imbrication
            currentType = 'bullet';
            currentContent = [line.substring(4).trim()]; // supprimer '> - '
          } 
          // Continuer le contenu de l'élément actuel
          else if (line.startsWith('> ')) {
            if (currentContent.length === 0) {
              // Début d'un nouvel élément non-liste
              currentIndent = 0;
              currentType = 'text';
            }
            currentContent.push(line.substring(2).trim()); // supprimer '> '
          }
          else if (line.trim() !== '') {
            // Ligne sans '>' mais pas vide, ajoutez-la au contenu actuel
            currentContent.push(line.trim());
          }
        }
        
        // Ajouter le dernier élément s'il existe
        if (currentContent.length > 0) {
          nestedList.push({
            indent: currentIndent,
            type: currentType,
            content: currentContent.join(' ')
          });
        }

        // Rendu HTML des éléments imbriqués avec la puce (bullet) pour les listes
        return (
          <div key={index} className="nested-content">
            {nestedList.map((item, itemIndex) => {
              const content = stylizeText(item.content);
              
              if (item.type === 'bullet' && item.indent > 0) {
                return (
                  <div key={itemIndex} className="tabbed-list-item">
                    <span className="bullet">•</span>
                    <span dangerouslySetInnerHTML={{ __html: content }} />
                  </div>
                );
              }
              
              return (
                <p key={itemIndex} className={item.indent > 0 ? 'tabbed-content' : 'normal-content'} 
                   dangerouslySetInnerHTML={{ __html: content }} />
              );
            })}
          </div>
        );
      }
      
      // Blocs de citation
      if (section.startsWith('> ')) {
        const quoteLines = section.split('\n');
        // Supprimer complètement les caractères '>' au début de chaque ligne
        const processedQuote = quoteLines
          .map(line => line.trim().startsWith('> ') ? line.substring(2).trim() : line.trim())
          .join('<br/>');
        
        return (
          <blockquote key={index} className="doc-quote" dangerouslySetInnerHTML={{ 
            __html: stylizeText(processedQuote)
          }} />
        );
      }
      
      // Titres avec ## (h2)
      if (section.startsWith('##') && !section.startsWith('###')) {
        const title = section.replace(/^##\s+/, '').trim();
        return <h2 key={index} className="text-wrapper-4">{title}</h2>;
      }
      
      // Titres avec ### (h3)
      if (section.startsWith('###')) {
        const title = section.replace(/^###\s+/, '').trim();
        return <h3 key={index} className="text-wrapper-5">{title}</h3>;
      }
      
      // Séparateurs horizontaux
      if (section.trim() === '---') {
        return <hr key={index} className="doc-separator" />;
      }
      
      // Listes à puces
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
      
      // Blocs de code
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
    
    // Sinon, afficher la section active
    const section = currentDoc.sections.find(s => s.title === activeSection);
    if (section) {
      return renderSection(section, 1);
    }
    
    return null;
  };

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
              className="text-wrapper" 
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
                  key={activeSubsection || activeSection}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="doc-main"
                >
                  {getCurrentContent()}
                  
                  {currentDoc && !activeSubsection && (
                    <DocumentNavigation 
                      currentDoc={currentDoc}
                      activeSection={activeSection}
                      setActiveSection={handleSectionClick}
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