import { FC, useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';

import './stylesheets/App.scss';

// components
import Navbar from './components/navbar/Navbar';
import Home from './components/home/Home';
import Documentation from './components/documentation/Documentation';
import Page404 from './components/Page404';
import PrivacyPolicy from './components/policies/PrivacyPolicy';
import TermsOfSale from './components/policies/TermsOfSale';
import Footer from './components/footer/Footer';
import Tools from './components/tools/Tools';
import MobileRedirect from './components/mobile/MobileRedirect';

// data
import { products } from './components/home/data/products';

// Gestionnaire pour les erreurs WebSocket en développement
if (process.env.NODE_ENV === 'development') {
  console.log('WebSocket error handler installed');
  
  window.addEventListener('error', (event) => {
    if (event.message && event.message.includes('WebSocket')) {
      console.warn('WebSocket connection error intercepted:', event.message);
      // Empêcher l'erreur de bloquer l'application
      event.preventDefault();
      return true;
    }
    return false;
  });
}

const navPages = [
  {
    name: 'Accueil',
    component: <Home products={products} />,
  },
  {
    name: 'Documentation',
    component: <Documentation />,
  },
  {
    name: 'Outils',
    component: <Tools />,
  },
  {
    name: 'privacy-policy',
    component: <PrivacyPolicy />,
    hidden: true,
  },
  {
    name: 'terms-of-sale',
    component: <TermsOfSale />,
    hidden: true,
  },
];

// Mobile
const isMobileDevice = () => {
  return window.innerWidth < 800;
};

const App: FC = () => {
  const [currentPage, setCurrentPage] = useState<number>(0);
  const [progress, setProgress] = useState<number>(0);
  const [notFound, setNotFound] = useState<boolean>(false);
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const [wsErrorOccurred, setWsErrorOccurred] = useState<boolean>(false);

  useEffect(() => {
    // Gestionnaire d'erreurs WebSocket pour React Refresh
    const handleWebSocketError = () => {
      if (!wsErrorOccurred) {
        console.warn('WebSocket connection to development server failed. Hot reloading might not work.');
        setWsErrorOccurred(true);
      }
    };
    
    window.addEventListener('error', handleWebSocketError);
    return () => window.removeEventListener('error', handleWebSocketError);
  }, [wsErrorOccurred]);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(isMobileDevice());
    };
    
    checkMobile();
    
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const content = document.getElementById('content');
    if (!content) return;

    const updateProgress = () => {
      const scrollTop = content.scrollTop;
      const scrollHeight = content.scrollHeight - content.clientHeight;
      const newProgress =
        scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
      setProgress(newProgress);
    };

    content.addEventListener('scroll', updateProgress);
    return () => content.removeEventListener('scroll', updateProgress);
  }, [currentPage]);

  useEffect(() => {
    const path = window.location.pathname;
    const pageIndex = navPages.findIndex(page => 
      path === `/${page.name.toLowerCase()}` || 
      (path === '/' && page.name === 'Accueil') ||
      (path === '/privacy-policy' && page.name === 'privacy-policy') ||
      (path === '/terms-of-sale' && page.name === 'terms-of-sale')
    );
    
    if (pageIndex === -1 && path !== '/') {
      setNotFound(true);
    } else {
      setNotFound(false);
      setCurrentPage(pageIndex !== -1 ? pageIndex : 0);
    }
  }, []);

  const visibleNavPages = navPages.filter(page => !page.hidden);

  if (isMobile) {
    return <MobileRedirect />;
  }

  return (
    <div id="app">
      {!notFound && (
        <Navbar
          progress={progress}
          pages={visibleNavPages}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      )}
      <div id="content">
        <AnimatePresence>
          {notFound ? <Page404 /> : navPages[currentPage].component}
        </AnimatePresence>
      </div>
      {!notFound && <Footer />}
    </div>
  );
};

export default App;
