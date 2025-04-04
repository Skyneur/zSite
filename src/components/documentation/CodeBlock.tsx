import React, { FC } from 'react';
import { CodeIcon } from './DocIcons';
import { FiCopy } from 'react-icons/fi';

interface CodeBlockProps {
  language: string;
  fileName?: string;
  code: string;
}

const CodeBlock: FC<CodeBlockProps> = ({ language, fileName, code }) => {
  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
  };

  // Fonction simple pour la coloration syntaxique
  const formatCode = (code: string, language: string): string => {
    // Cette fonction est très basique et devrait être remplacée par une bibliothèque de coloration syntaxique
    // comme prism.js ou highlight.js pour une solution robuste
    if (language.toLowerCase() === 'lua') {
      // Coloration simple pour Lua
      return code
        .replace(/(local|function|end|if|else|then|for|in|do|return|true|false|nil)/g, '<span class="keyword">$1</span>')
        .replace(/(".*?")/g, '<span class="string">$1</span>')
        .replace(/(--.*)/g, '<span class="comment">$1</span>')
        .replace(/(\w+)(?=\s*[({])/g, '<span class="function">$1</span>');
    }
    return code;
  };

  return (
    <div className="code-block">
      <div className="code-header">
        <div className="language-icon">
          {language === 'lua' && 
            <img src="/images/lua-icon.svg" alt="Lua" />
          }
        </div>
        <div className="file-name">{fileName || language}</div>
        <button className="copy-button" onClick={copyToClipboard}>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
          </svg>
        </button>
      </div>
      <div className="code-content">
        <pre>
          <code dangerouslySetInnerHTML={{ __html: formatCode(code, language) }} />
        </pre>
      </div>
    </div>
  );
};

export default CodeBlock;