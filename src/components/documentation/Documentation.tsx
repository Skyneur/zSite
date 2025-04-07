import React, { FC, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import documentations from '../../documentation';
import { DocSection } from '../../documentation/types';
import './Documentation.scss';
import { CodeIcon, ScrollIcon, ArrowIcon, LuaIcon, CopyIcon } from './DocIcons';
import CodeBlock from './CodeBlock';

// Ajoutez cette fonction pour détecter les appareils mobiles
const isMobile = () => {
  return window.innerWidth <= 768;
};

const Documentation: FC = () => {
  const [selectedDoc, setSelectedDoc] = useState(documentations[0]?.id || '');
  const [expandedSections, setExpandedSections] = useState<{ [key: string]: boolean }>({});
  const [activeSection, setActiveSection] = useState<string>('');
  const [docSelectVisible, setDocSelectVisible] = useState(false);

  const currentDoc = documentations.find(doc => doc.id === selectedDoc);

  useEffect(() => {
    if (currentDoc && currentDoc.sections.length > 0) {
      const initialExpandedState: { [key: string]: boolean } = {};
      
      currentDoc.sections.forEach(section => {
        initialExpandedState[section.title] = section.title === 'Thèmes';
      });
      
      setExpandedSections(initialExpandedState);
      setActiveSection(currentDoc.sections[0].title);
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
  }, [activeSection]);

  const toggleSection = (sectionTitle: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionTitle]: !prev[sectionTitle]
    }));
  };

  const findActiveSubsection = (section: DocSection): boolean => {
    if (section.title === activeSection) {
      return true;
    }
    if (section.subsections) {
      return section.subsections.some(subsection => findActiveSubsection(subsection));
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
            const isActive = findActiveSubsection(section);
            
            if (section.subsections && section.subsections.length > 0) {
              return (
                <div className={`section-container ${isExpanded ? 'expanded' : ''}`} key={index}>
                  <div 
                    className={`div-3 ${isActive ? 'active' : ''}`} 
                    onClick={() => toggleSection(section.title)}
                  >
                    <div className="text-wrapper-3">{section.title}</div>
                    <div 
                      className="weui-arrow-filled" 
                      style={{ transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)' }}
                    >
                      <ArrowIcon />
                    </div>
                  </div>
                  
                  {isExpanded && section.subsections && (
                    <div className="div-4">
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
                      </div>
                    </div>
                  )}
                </div>
              );
            }
            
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

  const stylizeText = (text: string) => {
    text = text.replace(/\*\*(.*?)\*\*/g, '<span class="text-wrapper-6">$1</span>');
    text = text.replace(/\*(.*?)\*/g, '<span class="text-wrapper-8">$1</span>');
    return text;
  };

  const renderStylizedContent = (content: string) => {
    const sections = content.split('\n\n');
    
    return sections.map((section, index) => {
      if (section.startsWith('###')) {
        const title = section.replace('###', '').trim();
        return <div key={index} className="text-wrapper-5">{title}</div>;
      }
      
      if (section.startsWith('```')) {
        const matches = section.match(/```(\w+)\s*([\s\S]*?)```/);
        if (matches && matches.length > 2) {
          const language = matches[1];
          const code = matches[2].trim();
          
          return (
            <CodeBlock 
              key={index}
              language={language}
              fileName={`${language}.lua`}
              code={code}
            />
          );
        }
      }
      
      return (
        <p key={index} className="les-notifications-de" dangerouslySetInnerHTML={{ 
          __html: '<span class="span">' + stylizeText(section) + '</span>' 
        }} />
      );
    });
  };

  const renderSection = (section: DocSection, level = 1) => (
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

  const renderBreadcrumb = () => {
    if (!currentDoc) return null;

    const activeSectionObj = currentDoc.sections.find(section => 
      section.title === activeSection || 
      section.subsections?.some(sub => sub.title === activeSection)
    );

    return (
      <div className="breadcrumb">
        <div className="text-wrapper">{currentDoc.name}</div>
        <div className="weui-arrow-filled"><ArrowIcon /></div>
        
        {activeSectionObj && activeSectionObj.title !== activeSection && (
          <>
            <div className="text-wrapper">{activeSectionObj.title}</div>
            <div className="weui-arrow-filled"><ArrowIcon /></div>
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
        {renderLeftMenu()}
        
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