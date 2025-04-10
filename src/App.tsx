import { FC, useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';

import './stylesheets/App.scss';

// components
import Navbar from './components/navbar/Navbar';
import Home from './components/home/Home';
import Documentation from './components/documentation/Documentation';
import Page404 from './components/Page404';

const products = [
  {
    name: 'zUI',
    developers: [
      'https://i.pinimg.com/originals/ab/61/d7/ab61d7fea707262599088ea0233e9e2f.jpg',
      'https://i.pinimg.com/originals/ab/61/d7/ab61d7fea707262599088ea0233e9e2f.jpg',
      'https://i.pinimg.com/originals/ab/61/d7/ab61d7fea707262599088ea0233e9e2f.jpg',
    ],
    description:
      'zUI est une bibliothèque avancée pour créer des menus NUI dans FiveM, alliant sobriété, optimisation et esthétique. ',
    header:
      'https://i.imgur.com/11irE88.png',
    links: [
      {
        label: 'Github',
        icon: 'github',
        url: 'https://github.com/ZProject-Official/zUI',
      },
    ],
  },
  {
    name: 'zSleep',
    developers: [
      'https://i.pinimg.com/originals/ab/61/d7/ab61d7fea707262599088ea0233e9e2f.jpg',
      'https://i.pinimg.com/originals/ab/61/d7/ab61d7fea707262599088ea0233e9e2f.jpg',
      'https://i.pinimg.com/originals/ab/61/d7/ab61d7fea707262599088ea0233e9e2f.jpg',
    ],
    description:
      'zSleep permet aux joueurs de dormir n\'importe où sur votre serveur FiveM : au sol ou dans des véhicules. Entièrement configurable, il assure une reconnexion fluide et enrichit le roleplay avec des mécaniques immersives.',
    header:
      'https://i.imgur.com/C5kf0Tk.png',
    links: [
      {
        label: 'Tebex',
        icon: 'tebex',
        url: 'https://zproject-webstore.tebex.io/category/2637069?ign=&fivem_id=1276739&sig=$2y$10$WVYPsAaX/Lkejnz.vDnd9OuPl4XbHa5iF3D969WVOjMzGKgq3EdV.&time=1744243655',
      },
    ],
  },
];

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
