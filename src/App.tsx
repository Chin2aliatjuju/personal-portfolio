import { useCallback, useEffect, useRef, useState } from 'react';
import { AmbientBackdrop } from './components/layout/AmbientBackdrop';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { About } from './components/sections/About';
import { Contact } from './components/sections/Contact';
import { ContentCreation } from './components/sections/ContentCreation';
import { Education } from './components/sections/Education';
import { Hero } from './components/sections/Hero';
import { Interests } from './components/sections/Interests';
import { Projects } from './components/sections/Projects';
import { Skills } from './components/sections/Skills';
import { Socials } from './components/sections/Socials';
import { BackToTop } from './components/ui/BackToTop';
import { LiquidEffects } from './components/ui/LiquidEffects';

export function App() {
  const [toastMessage, setToastMessage] = useState<string>('');
  const [toastOpen, setToastOpen] = useState<boolean>(false);
  const timerRef = useRef<number | null>(null);

  const showNotification = useCallback((message: string) => {
    setToastMessage(message);
    setToastOpen(true);

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setToastOpen(false);
    }, 3200);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <AmbientBackdrop />
      <LiquidEffects />
      <Navbar />

      <main id="main-content" className="page-main">
        <Hero />
        <About />
        <Education />
        <Skills />
        <Interests />
        <Projects />
        <ContentCreation />
        <Socials />
        <Contact onNotify={showNotification} />
      </main>

      <Footer />
      <BackToTop />

      <div
        className={`toast ${toastOpen ? 'is-open' : ''}`}
        role="status"
        aria-live="polite"
      >
        {toastMessage}
      </div>
    </div>
  );
}

export default App;
