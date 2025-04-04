import React, { FC, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import documentations from '../../documentation';
import { DocSection } from '../../documentation/types';
import './Documentation.scss';
import ReactMarkdown from 'react-markdown';
import CodeBlock from './CodeBlock';
import { ScrollIcon, ArrowIcon } from './DocIcons';

const Documentation: FC = () => {
  const [selectedDoc, setSelectedDoc] = useState(documentations[0]?.id || '');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedSections, setExpandedSections] = useState<{ [key: string]: boolean }>({});
  const [activeSection, setActiveSection] = useState<string>('');
  const [docNavOpen, setDocNavOpen] = useState(false);

  const filteredDocs = documentations.filter(doc => 
    doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doc.description.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const currentDoc = documentations.find(doc => doc.id === selectedDoc);

  // Initialiser les sections développées avec la première section
  useEffect(() => {
    if (currentDoc && currentDoc.sections.length > 0) {
      setExpandedSections({
        [currentDoc.sections[0].title]: true
      });
      setActiveSection(currentDoc.sections[0].title);
    }
  }, [currentDoc]);

  const toggleSection = (sectionTitle: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionTitle]: !prev[sectionTitle]
    }));
  };

  const toggleDocNav = () => {
    setDocNavOpen(!docNavOpen);
  };

  const flattenSections = (sections: DocSection[], level = 1): { title: string; level: number }[] => {
    return sections.reduce((acc: { title: string; level: number }[], section) => {
      acc.push({ title: section.title, level });
      if (section.subsections && section.subsections.length > 0) {
        acc = [...acc, ...flattenSections(section.subsections, level + 1)];
      }
      return acc;
    }, []);
  };

  const allSections = currentDoc ? flattenSections(currentDoc.sections) : [];

  const scrollToSection = (sectionTitle: string) => {
    const element = document.getElementById(`section-${sectionTitle.replace(/\s+/g, '-').toLowerCase()}`);
    if (element) {
      // Ajuster le défilement pour tenir compte de la navbar
      const navbarHeight = window.innerHeight * 0.06; // 6% de la hauteur de la fenêtre
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - navbarHeight - 20;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      
      setActiveSection(sectionTitle);
    }
  };

  // Fonction pour rendre les sections avec les IDs appropriés
  const renderSection = (section: DocSection, level = 1) => (
    <div 
      className="doc-section" 
      key={section.title} 
      id={`section-${section.title.replace(/\s+/g, '-').toLowerCase()}`}
    >
      <h3 className={`section-title level-${level}`}>
        {level > 1 && <span className="primary">{'//'.repeat(level-1)}</span>} {section.title}
      </h3>
      <div className="section-content">
        {typeof section.content === 'string' ? (
          processMarkdown(section.content)
        ) : (
          section.content
        )}
      </div>
      {section.subsections?.map(subsection => renderSection(subsection, level + 1))}
    </div>
  );

  const processMarkdown = (content: string) => {
    const components = {
      code: ({ node, inline, className, children, ...props }: any) => {
        const match = /language-(\w+)/.exec(className || '');
        const fileMatch = /file=([^}]+)}/.exec(className || '');
        
        if (!inline && match) {
          return (
            <CodeBlock
              language={match[1]}
              fileName={fileMatch ? fileMatch[1] : undefined}
              code={String(children).replace(/\n$/, '')}
            />
          );
        }
        return <code className={className} {...props}>{children}</code>;
      }
    };
    
    return (
      <ReactMarkdown components={components}>
        {content}
      </ReactMarkdown>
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
        <div className="left-panel">
          {/* Barre de navigation à gauche (documentations) */}
          <div className="doc-nav">
            <div className="doc-nav-header" onClick={toggleDocNav}>
              <div className="icon-container">
                <div className="icon-bg">
                  <img src="/images/lua-icon.svg" alt="Documentation" width="16" height="16" />
                </div>
              </div>
              <div className="header-text">
                <h2>{currentDoc?.name || "Documentation"}</h2>
                <span className="version">v{currentDoc?.version || "1.0"}</span>
              </div>
              <div className={`arrow-icon ${docNavOpen ? 'open' : ''}`}>
                <svg width="12" height="24" viewBox="0 0 12 24" fill="none">
                  <path d="M3 8L9 12L3 16V8Z" fill="white" fillOpacity="0.5" />
                </svg>
              </div>
            </div>
            
            {docNavOpen && (
              <div className="doc-dropdown">
                <input
                  type="text"
                  className="search-input"
                  placeholder="Rechercher une documentation..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                />
                
                <div className="doc-list">
                  {filteredDocs.map(doc => (
                    <div
                      key={doc.id}
                      className={`doc-item ${selectedDoc === doc.id ? 'selected' : ''}`}
                      onClick={() => {
                        setSelectedDoc(doc.id);
                        setDocNavOpen(false);
                      }}
                    >
                      <h3>{doc.name}</h3>
                      <p className="doc-description">{doc.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Table des matières (maintenant sous la navigation des documentations) */}
          <div className="toc-nav">
            <div className="toc-header">
              <h3>Table des matières</h3>
            </div>
            <div className="toc-content">
              {allSections.map((section, index) => (
                <div 
                  key={index}
                  className={`toc-item level-${section.level} ${activeSection === section.title ? 'active' : ''}`}
                  onClick={() => scrollToSection(section.title)}
                >
                  <span>{section.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Contenu principal de la documentation */}
        <div className="doc-content">
          {currentDoc ? (
            <>
              <div className="breadcrumb">
                <span className="breadcrumb-item muted">Documentation</span>
                <svg className="arrow-icon" width="12" height="24" viewBox="0 0 12 24" fill="none">
                  <path d="M3 8L9 12L3 16V8Z" fill="white" fillOpacity="0.5" />
                </svg>
                <span className="breadcrumb-item">{currentDoc.name}</span>
              </div>
              
              <h1 className="doc-title">{currentDoc.name}</h1>
              
              <div className="doc-intro">
                <p className="doc-description">{currentDoc.description}</p>
              </div>
              
              <div className="doc-main">
                {currentDoc.sections.map(section => renderSection(section))}
              </div>
            </>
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