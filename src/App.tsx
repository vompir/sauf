import { useCallback, useEffect, useRef, useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Licenses } from './components/Licenses';
import { Projects } from './components/Projects';
import { ServiceModal } from './components/ServiceModal';
import { Services } from './components/Services';
import type { Service } from './data/content';

function App() {
  const [activeService, setActiveService] = useState<Service | null>(null);
  const [activeSection, setActiveSection] = useState('');
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const sectionIds = ['about', 'services', 'projects', 'licenses', 'contacts'];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const openService = useCallback((service: Service, trigger: HTMLElement) => {
    triggerRef.current = trigger;
    setActiveService(service);
  }, []);

  const closeService = useCallback(() => {
    setActiveService(null);
    window.setTimeout(() => triggerRef.current?.focus(), 0);
  }, []);

  return (
    <div id="top">
      <Header activeSection={activeSection} />
      <main>
        <Hero />
        <About />
        <Services onOpenService={openService} />
        <Projects />
        <Licenses />
        <Contact />
      </main>
      <Footer />
      <ServiceModal service={activeService} onClose={closeService} />
    </div>
  );
}

export default App;
