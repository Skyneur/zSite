import React, { FC, useState, useCallback, useRef } from 'react';
import { CopyIcon, getLanguageIcon } from './DocIcons';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

interface CodeBlockProps {
  language: string;
  fileName?: string;
  code: string;
  className?: string; // Ajouter cette ligne
}

const CodeBlock: FC<CodeBlockProps> = ({ language, fileName, code, className }) => {
  const [copied, setCopied] = useState(false);
  const codeRef = useRef<HTMLDivElement>(null);
  const rawCode = code.trim(); // Code brut sans formatage HTML
  
  const copyToClipboard = useCallback(() => {
    navigator.clipboard.writeText(rawCode);
    setCopied(true);
    
    const timer = setTimeout(() => {
      setCopied(false);
    }, 1500);
    
    return () => clearTimeout(timer);
  }, [rawCode]);

  // Styles personnalisés pour SyntaxHighlighter avec des types corrects
  const customStyle = {
    backgroundColor: 'transparent',
    margin: '0',
    padding: '1em',
    fontFamily: 'Menlo, Monaco, Consolas, "Courier New", monospace',
    fontSize: '0.9em',
    lineHeight: '1.5',
    overflow: 'auto' as const,  // Type correct pour overflow
  };

  // Couleurs personnalisées pour les différents éléments de syntaxe
  const customTheme = {
    ...vscDarkPlus,
    'comment': { color: '#555' }, // Commentaires en nuance plus claire
    'string': { color: '#ffa5a3' },  // Chaînes en nuance intermédiaire
    'number': { color: '#FF4E4C' },  // Nombres en nuance plus foncée
    'keyword': { color: '#FF3837' }, // Mots-clés en couleur principale
    'function': { color: '#FF5C5A' }, // Fonctions en nuance plus claire
    'variable': { color: '#FF7E7D' }, // Variables en nuance intermédiaire
    'punctuation': { color: '#FFF' }, // Ponctuation en nuance plus claire
    'operator': { color: '#FFB1B0' },    // Opérateurs en nuance encore plus claire
  };

  // Liste des langages supportés avec leur nom d'affichage
  const languageNames: { [key: string]: string } = {
    'lua': 'Lua',
    'js': 'JavaScript',
    'ts': 'TypeScript',
    'javascript': 'JavaScript',
    'typescript': 'TypeScript',
    'html': 'HTML',
    'css': 'CSS',
    'json': 'JSON',
    'py': 'Python',
    'python': 'Python',
    'md': 'Markdown',
    'markdown': 'Markdown',
    'sql': 'SQL',
  };

  return (
    <div className={`code-block ${className || ''}`}>
      <div className="overlap-group">
        <div className="div-3">
          <div className="devicon-plain-lua">
            {getLanguageIcon(language)}
          </div>
          <div className="text-wrapper-9">
            {fileName || `${languageNames[language.toLowerCase()] || language}`}
          </div>
        </div>
        <div 
          className={`clarity-paste-solid ${copied ? 'copied' : ''}`}
          onClick={copyToClipboard}
          aria-label={copied ? "Copié !" : "Copier le code"}
          title={copied ? "Copié !" : "Copier le code"}
        >
          {copied ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00FF00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          ) : (
            <CopyIcon />
          )}
        </div>
      </div>
      <div className="code-content" ref={codeRef}>
        <SyntaxHighlighter
          language={language === 'js' ? 'javascript' : language}
          style={customTheme}
          customStyle={customStyle}
          showLineNumbers={language !== 'markdown' && language !== 'md'}
          wrapLongLines={true}
        >
          {rawCode}
        </SyntaxHighlighter>
      </div>
    </div>
  );
};

export default React.memo(CodeBlock);