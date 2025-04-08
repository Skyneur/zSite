import React from 'react';
import './DocFooter.scss';

const DocFooter: React.FC = () => {
  return (
    <div className="doc-footer">
    <p className="credit-text">
      Conçu et développé par <a href="https://github.com/Skyneur" target="_blank" rel="noopener noreferrer" className="doc-link">Skyneur</a>, membre de la <a href="https://github.com/ZProject-Official" target="_blank" rel="noopener noreferrer" className="doc-link">zSquad</a>
    </p>
    </div>
  );
};

export default DocFooter;