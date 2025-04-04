import React, { FC } from 'react';
import { Documentation } from '../../documentation/types';

interface DocSidebarProps {
  documentations: Documentation[];
  selectedDoc: string;
  setSelectedDoc: (id: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const DocSidebar: FC<DocSidebarProps> = ({
  documentations,
  selectedDoc,
  setSelectedDoc,
  searchQuery,
  setSearchQuery
}) => {
  const currentDoc = documentations.find(doc => doc.id === selectedDoc);
  
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="icon-container">
          <div className="icon-bg"></div>
        </div>
        <div className="header-text">
          <h2>{currentDoc?.name || "Documentation"}</h2>
          <span className="version">Version {currentDoc?.version || "1.0"}</span>
        </div>
        <div className="scroll-icon"></div>
      </div>
      
      <div className="separator"></div>
      
      <div className="sidebar-nav">
        {currentDoc?.sections.map((section, index) => (
          <div className="nav-section" key={index}>
            <div className="section-header">
              <span className="section-title">{section.title}</span>
              {section.subsections && section.subsections.length > 0 && (
                <span className="arrow-icon"></span>
              )}
            </div>
            
            {section.subsections && section.subsections.length > 0 && (
              <div className="subsection-container">
                <div className="vertical-line"></div>
                {section.subsections.map((subsection, subIndex) => (
                  <div 
                    key={subIndex} 
                    className={`subsection ${
                      subIndex === 0 ? 'active' : ''
                    }`}
                  >
                    <span className="subsection-title">{subsection.title}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default DocSidebar;