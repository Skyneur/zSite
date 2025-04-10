import { FC, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import './Navbar.scss';

import logo from '../../assets/images/logo.svg';

interface NavbarProps {
  progress: number;
  pages: { name: string }[];
  currentPage: number;
  setCurrentPage(page: number): void;
}

const Navbar: FC<NavbarProps> = ({
  progress,
  pages,
  currentPage,
  setCurrentPage,
}: NavbarProps) => {
  useEffect(() => {
    document.documentElement.style.setProperty(
      '--progress-width',
      `${progress}%`
    );
  }, [progress]);
  
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -100 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -100 }}
        id="navbar"
      >
        <img src={logo} alt="logo" id="logo" />
        <div id="pages">
          {pages.map((page, index) => {
            return (
              <h1
                key={`nav-page-${index}`}
                className={`page ${index === currentPage && 'selected'}`}
                onClick={() => setCurrentPage(index)}
              >
                {page.name.toUpperCase()}
              </h1>
            );
          })}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default Navbar;
