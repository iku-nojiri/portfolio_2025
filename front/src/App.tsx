import './App.css';
import { MenuToggleProvider } from './providers/MenuToggleProvider';
import { ModeSwitchProvider } from './providers/ModeSwitchProvider';
import { AnimatePresence } from 'motion/react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Home, Works, SingleWorks, TechBlogs, News, SingleNews, AboutMe, Contact, NotFound } from './views/pages/';

export const App = () => {
  const location = useLocation();
  return (
    <MenuToggleProvider>
      <ModeSwitchProvider>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/works" element={<Works />} />
            <Route path="/works/:id" element={<SingleWorks />} />
            <Route path="/tech-blogs" element={<TechBlogs />} />
            <Route path="/news" element={<News />} />
            <Route path="/news/:id" element={<SingleNews />} />
            <Route path="/about-me" element={<AboutMe />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AnimatePresence>
      </ModeSwitchProvider>
    </MenuToggleProvider>
  );
};
