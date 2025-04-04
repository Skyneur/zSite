import React, { FC, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import documentations from '../../documentation';
import { DocSection } from '../../documentation/types';
import './Documentation.scss';
import ReactMarkdown from 'react-markdown';
import CodeBlock from './CodeBlock';

// Importez les images et icônes nécessaires
// Ces chemins doivent être ajustés en fonction de votre structure de dossiers
import codeIcon from "../../assets/icons/code-icon.svg";
import scrollIcon from "../../assets/icons/uil-scroll.svg";
import arrowIcon from "../../assets/icons/arrow.svg"; 
import arrowDownIcon from "../../assets/icons/arrow-down.svg";
import clarityPasteSolid from "../../assets/icons/clarity-paste-solid.svg";
import deviconPlainLua from "../../assets/icons/devicon-plain-lua.svg";

const Documentation: FC = () => {
  const [selectedDoc, setSelectedDoc] = useState(documentations[0]?.id || '');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedSections, setExpandedSections] = useState<{ [key: string]: boolean }>({});
  const [activeSection, setActiveSection] = useState<string>('');

  const currentDoc = documentations.find(doc => doc.id === selectedDoc);

  // Initialiser les sections développées
  useEffect(() => {
    if (currentDoc && currentDoc.sections.length > 0) {
      const initialExpandedState: { [key: string]: boolean } = {};
      
      // Pour le design, on étend par défaut la section "Thèmes" (ajustez selon votre besoin)
      currentDoc.sections.forEach(section => {
        initialExpandedState[section.title] = section.title === 'Thèmes';
      });
      
      setExpandedSections(initialExpandedState);
      setActiveSection(currentDoc.sections[0].title);
    }
  }, [currentDoc]);

  const toggleSection = (sectionTitle: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionTitle]: !prev[sectionTitle]
    }));
  };

  // Trouver la sous-section active
  const findActiveSubsection = (section: DocSection): boolean => {
    if (section.title === activeSection) {
      return true;
    }
    if (section.subsections) {
      return section.subsections.some(subsection => findActiveSubsection(subsection));
    }
    return false;
  };

  // Fonction pour rendre le menu de gauche selon le design
  const renderLeftMenu = () => {
    if (!currentDoc) return null;

    return (
      <div className="frame left-panel">
        <div className="div">
          <div className="text-wrapper">{currentDoc.name}</div>
          <div className="text-wrapper-2">Version {currentDoc.version}</div>
          <div className="mingcute-code-line">
            <img className="group" alt="Code icon" src={codeIcon} />
          </div>
          <img className="uil-scroll" alt="Scroll" src={scrollIcon} />
        </div>
        
        <div className="rectangle" />
        
        <div className="group-2">
          {currentDoc.sections.map((section, index) => {
            const isExpanded = expandedSections[section.title];
            const isActive = findActiveSubsection(section);
            
            // Si la section a des sous-sections
            if (section.subsections && section.subsections.length > 0) {
              return (
                <div className={`section-container ${isExpanded ? 'expanded' : ''}`} key={index}>
                  <div 
                    className={`div-3 ${isActive ? 'active' : ''}`} 
                    onClick={() => toggleSection(section.title)}
                  >
                    <div className="text-wrapper-3">{section.title}</div>
                    <img 
                      className="weui-arrow-filled" 
                      alt="Toggle section" 
                      src={arrowIcon} 
                      style={{ transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)' }}
                    />
                  </div>
                  
                  {isExpanded && section.subsections && (
                    <div className="div-4">
                      <div className="div-2">
                        <div className={`text-wrapper-4 ${isActive ? 'active' : ''}`}>{section.title}</div>
                        <img className="img" alt="Arrow down" src={arrowDownIcon} />
                      </div>
                      
                      <div className="overlap-group">
                        {section.subsections.map((subsection, subIndex) => {
                          const isSubActive = activeSection === subsection.title;
                          
                          return (
                            <div 
                              className={`div-wrapper-${subIndex + 2} ${isSubActive ? 'active' : ''}`}
                              key={subIndex}
                              onClick={() => setActiveSection(subsection.title)}
                            >
                              <div className={`text-wrapper-${isSubActive ? '6' : '5'}`}>{subsection.title}</div>
                            </div>
                          );
                        })}
                        <div className="rectangle-2" />
                      </div>
                    </div>
                  )}
                </div>
              );
            }
            
            // Section simple sans sous-sections
            return (
              <div 
                className={`div-wrapper ${activeSection === section.title ? 'active' : ''}`}
                key={index}
                onClick={() => setActiveSection(section.title)}
              >
                <div className="text-wrapper-3">{section.title}</div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // Fonction pour styliser le contenu
  const stylizeText = (text: string) => {
    // Remplacer les **texte** par des spans avec la classe text-wrapper-6
    text = text.replace(/\*\*(.*?)\*\*/g, '<span class="text-wrapper-6">$1</span>');
    
    // Remplacer les *texte* par des spans avec la classe text-wrapper-8
    text = text.replace(/\*(.*?)\*/g, '<span class="text-wrapper-8">$1</span>');
    
    return text;
  };

  // Fonction pour rendre les sections avec style
  const renderStylizedContent = (content: string) => {
    // Séparer le contenu en sections
    const sections = content.split('\n\n');
    
    return sections.map((section, index) => {
      // Vérifier si c'est un titre (### Titre)
      if (section.startsWith('###')) {
        const title = section.replace('###', '').trim();
        return (
          <div key={index} className="text-wrapper-5">{title}</div>
        );
      }
      
      // Vérifier si c'est un bloc de code
      if (section.startsWith('```')) {
        // Extraire le langage et le code
        const matches = section.match(/```(\w+)\s*([\s\S]*?)```/);
        if (matches && matches.length > 2) {
          const language = matches[1];
          const code = matches[2].trim();
          
          return (
            <div key={index} className="div-2 code-block">
              <div className="overlap-group">
                <div className="div-3">
                  <img className="devicon-plain-lua" alt="Lua icon" src={deviconPlainLua} />
                  <img 
                    className="clarity-paste-solid" 
                    alt="Copy" 
                    src={clarityPasteSolid} 
                    onClick={() => navigator.clipboard.writeText(code)}
                  />
                </div>
                <div className="text-wrapper-9">{language}.lua</div>
              </div>
              <p className="local-menu-zui" dangerouslySetInnerHTML={{ 
                __html: code
                  .replace(/local/g, '<span class="text-wrapper-10">local</span>')
                  .replace(/CreateMenu/g, '<span class="text-wrapper-11">CreateMenu</span>')
                  .replace(/((?!local|CreateMenu)[\w.]+)/g, '<span class="text-wrapper-7">$1</span>')
              }} />
            </div>
          );
        }
      }
      
      // Paragraphe normal
      return (
        <p key={index} className="les-notifications-de" dangerouslySetInnerHTML={{ 
          __html: '<span class="span">' + stylizeText(section) + '</span>' 
        }} />
      );
    });
  };

  // Fonction pour rendre une section
  const renderSection = (section: DocSection, level = 1) => {
    return (
      <div 
        className="doc-section" 
        key={section.title} 
        id={`section-${section.title.replace(/\s+/g, '-').toLowerCase()}`}
      >
        {level === 1 ? (
          <h1 className="text-wrapper-3">{section.title}</h1>
        ) : (
          <h2 className="text-wrapper-4">{section.title}</h2>
        )}
        
        <div className="section-content">
          {typeof section.content === 'string' ? (
            renderStylizedContent(section.content)
          ) : (
            section.content
          )}
        </div>
        
        {section.subsections?.map(subsection => renderSection(subsection, level + 1))}
      </div>
    );
  };

  // Créer le fil d'Ariane
  const renderBreadcrumb = () => {
    if (!currentDoc) return null;

    const activeSectionObj = currentDoc.sections.find(section => 
      section.title === activeSection || 
      section.subsections?.some(sub => sub.title === activeSection)
    );

    const activeSubsection = activeSectionObj?.subsections?.find(sub => 
      sub.title === activeSection
    );

    return (
      <div className="breadcrumb">
        <div className="text-wrapper">{currentDoc.name}</div>
        <img className="weui-arrow-filled" alt="Arrow" src={arrowIcon} />
        
        {activeSectionObj && activeSectionObj.title !== activeSection && (
          <>
            <div className="text-wrapper">{activeSectionObj.title}</div>
            <img className="weui-arrow-filled" alt="Arrow" src={arrowIcon} />
          </>
        )}
        
        <div className="text-wrapper-2">{activeSection}</div>
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      id="documentation"
    >
      <div className="doc-container">
        {/* Menu de gauche avec le nouveau design */}
        {renderLeftMenu()}
        
        {/* Contenu principal de la documentation */}
        <div className="doc-content">
          {currentDoc ? (
            <div className="content-frame">
              {renderBreadcrumb()}
              
              <div className="doc-main">
                {currentDoc.sections.map(section => 
                  (section.title === activeSection || 
                   section.subsections?.some(sub => sub.title === activeSection)) && 
                  renderSection(section)
                )}
                
                {currentDoc.sections.map(section => 
                  section.subsections?.map(subsection => 
                    subsection.title === activeSection && renderSection(subsection)
                  )
                )}
              </div>
            </div>
          ) : (
            <div className="no-doc-selected">
              <h2>Sélectionnez une documentation</h2>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default Documentation;