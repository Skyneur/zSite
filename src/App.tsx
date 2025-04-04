import { FC, useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';

import './stylesheets/App.scss';

// components
import Navbar from './components/navbar/Navbar';
import Home from './components/home/Home';
import Documentation from './components/documentation/Documentation';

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
      'https://media-rockstargames-com.akamaized.net/tina-uploads/posts/ak73k92o47ko75/5de9d8bc4ffeabb209ec67ab3721ea281da5cd05.jpg',
    links: [
      {
        label: 'Github',
        icon: 'github',
        url: 'https://github.com/ZProject-Official/zUI',
      },
    ],
  },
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
      'https://media-rockstargames-com.akamaized.net/tina-uploads/posts/ak73k92o47ko75/5de9d8bc4ffeabb209ec67ab3721ea281da5cd05.jpg',
    links: [
      {
        label: 'Tebex',
        icon: 'tebex',
        url: 'https://github.com/ZProject-Official/zUI',
      },
    ],
  },
];

const pages = [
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

  return (
    <div id="app">
      <Navbar
        progress={progress}
        pages={pages}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
      <div id="content">
        <AnimatePresence>{pages[currentPage].component}</AnimatePresence>
      </div>
    </div>
  );
};

export default App;
