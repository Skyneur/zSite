import { FC, useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';

import './stylesheets/App.scss';

// components
import Navbar from './components/navbar/Navbar';
import Home from './components/home/Home';
import Documentation from './components/documentation/Documentation';
import Page404 from './components/Page404';

// data
import { products } from './components/home/data/products';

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
    component: <div key="caa"></div>,
  },
];

const App: FC = () => {
  const [currentPage, setCurrentPage] = useState<number>(0);
  const [progress, setProgress] = useState<number>(0);
  const [notFound, setNotFound] = useState<boolean>(false);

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

  // Récupération de l'URL pour potentiellement afficher la page 404
  useEffect(() => {
    const path = window.location.pathname;
    // Vérifier si le chemin correspond à une de nos pages
    const pageIndex = navPages.findIndex(page => 
      path === `/${page.name.toLowerCase()}` || 
      (path === '/' && page.name === 'Accueil')
    );
    
    if (pageIndex === -1 && path !== '/') {
      setNotFound(true);
    } else {
      setNotFound(false);
      setCurrentPage(pageIndex !== -1 ? pageIndex : 0);
    }
  }, []);

  return (
    <div id="app">
      {!notFound && (
        <Navbar
          progress={progress}
          pages={navPages}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      )}
      <div id="content">
        <AnimatePresence>
          {notFound ? <Page404 /> : navPages[currentPage].component}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default App;
