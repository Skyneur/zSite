import React, { FC, useState } from 'react';
import { LuaIcon, CopyIcon } from './DocIcons';

interface CodeBlockProps {
  language: string;
  fileName?: string;
  code: string;
}

const CodeBlock: FC<CodeBlockProps> = ({ language, fileName, code }) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    
    // Réinitialiser l'état après 1.5 secondes
    setTimeout(() => {
      setCopied(false);
    }, 1500);
  };

  // Fonction pour formater le code Lua avec les styles existants
  const formatLuaCode = (code: string): string => {
    return code
      .replace(/local/g, '<span class="text-wrapper-10">local</span>')
      .replace(/CreateMenu/g, '<span class="text-wrapper-11">CreateMenu</span>')
      .replace(/((?!local|CreateMenu)[\w.]+)/g, '<span class="text-wrapper-7">$1</span>');
  };

  return (
    <div className="code-block">
      <div className="overlap-group">
        <div className="div-3">
          <div className="devicon-plain-lua">
            <LuaIcon />
          </div>
          <div 
            className={`clarity-paste-solid ${copied ? 'copied' : ''}`}
            onClick={copyToClipboard}
          >
            <CopyIcon />
          </div>
        </div>
        <div className="text-wrapper-9">{fileName || `${language}.lua`}</div>
      </div>
      {language === 'lua' ? (
        <p className="local-menu-zui" dangerouslySetInnerHTML={{ 
          __html: formatLuaCode(code)
        }} />
      ) : (
        <p className="local-menu-zui">{code}</p>
      )}
    </div>
  );
};

export default CodeBlock;