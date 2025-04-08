import React from 'react';

// Icônes pour la barre latérale (blanc)
export const ScrollIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 17L7 12H17L12 17Z" fill="white" />
  </svg>
);

export const ArrowIcon = () => (
  <svg width="12" height="24" viewBox="0 0 12 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 8L9 12L3 16V8Z" fill="white" strokeWidth="0" />
  </svg>
);

export const CodeIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9.4 16.6L4.8 12L9.4 7.4L8 6L2 12L8 18L9.4 16.6ZM14.6 16.6L19.2 12L14.6 7.4L16 6L22 12L16 18L14.6 16.6Z" fill="white" />
  </svg>
);

// Icônes pour le markdown (rouge #FF3837)
export const LuaIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 0C3.6 0 0 3.6 0 8C0 12.4 3.6 16 8 16C12.4 16 16 12.4 16 8C16 3.6 12.4 0 8 0ZM8 14C4.7 14 2 11.3 2 8C2 4.7 4.7 2 8 2C11.3 2 14 4.7 14 8C14 11.3 11.3 14 8 14Z" fill="#FF3837" />
    <path d="M10 4H6V6H10V4Z" fill="#FF3837" />
    <path d="M10 7H6V9H10V7Z" fill="#FF3837" />
    <path d="M10 10H6V12H10V10Z" fill="#FF3837" />
  </svg>
);

export const CopyIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF3837" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
  </svg>
);

// Animation icônes
export const LoadingIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="spinning-icon">
    <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.58 20 4 16.42 4 12C4 7.58 7.58 4 12 4C16.42 4 20 7.58 20 12C20 16.42 16.42 20 12 20Z" fill="#FF3837" fillOpacity="0.3" />
    <path d="M12 2V4C16.42 4 20 7.58 20 12C20 16.42 16.42 20 12 20V22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2Z" fill="#FF3837" />
  </svg>
);

export const GlowBall = () => (
  <div className="glow-ball"></div>
);

// Fonction qui renvoie l'icône appropriée en fonction du langage
export const getLanguageIcon = (language: string) => {
  switch (language.toLowerCase()) {
    case 'lua':
      return <LuaIcon />;
    case 'js':
    case 'javascript':
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="16" height="16" fill="#F7DF1E" />
          <path d="M4.2 13.3L5.3 12.7C5.5 13.1 5.7 13.4 6.1 13.4C6.5 13.4 6.7 13.3 6.7 12.7V7.5H8.1V12.7C8.1 14.1 7.3 14.8 6.1 14.8C5.1 14.8 4.4 14.2 4.2 13.3ZM9 13L10.1 12.4C10.3 12.9 10.7 13.2 11.2 13.2C11.8 13.2 12.1 12.9 12.1 12.5C12.1 12 11.7 11.8 11.1 11.5L10.7 11.3C9.8 11 9.2 10.5 9.2 9.5C9.2 8.6 9.9 7.9 11.1 7.9C12 7.9 12.6 8.2 13 9L12 9.7C11.8 9.3 11.6 9.1 11.1 9.1C10.7 9.1 10.4 9.3 10.4 9.7C10.4 10.1 10.7 10.3 11.2 10.6L11.6 10.7C12.7 11.1 13.3 11.6 13.3 12.6C13.3 13.7 12.4 14.4 11.2 14.4C10.1 14.4 9.4 13.8 9 13Z" fill="black" />
        </svg>
      );
    case 'bash':
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="16" height="16" fill="#333333" />
          <path d="M2 2H14V14H2V2Z" fill="#333333" />
          <path d="M7.2 12L5.6 10.4L7.2 8.8L6.4 8L4 10.4L6.4 12.8L7.2 12Z" fill="#FFFFFF" />
          <path d="M8 11.2H12V12H8V11.2Z" fill="#FFFFFF" />
          <path d="M2.4 4H13.6V6.4H2.4V4Z" fill="#66C2CD" />
        </svg>
      );
    default:
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="16" height="16" rx="2" fill="#FF3837" fillOpacity="0.2" />
          <path d="M3 3H13V5H3V3Z" fill="#FF3837" />
          <path d="M3 7H13V9H3V7Z" fill="#FF3837" />
          <path d="M3 11H8V13H3V11Z" fill="#FF3837" />
        </svg>
      );
  }
};