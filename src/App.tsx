import { useCallback, useEffect, useRef, useState, type ReactElement } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutModal, ProjectModal } from './components/Modals';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { TechStackSection } from './components/TechStackSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { NAV_ITEMS, type ProjectItem } from './data/portfolio';

export default function App(): ReactElement {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [aboutModalOpen, setAboutModalOpen] = useState(false);
  const [prefilledSubject, setPrefilledSubject] = useState('');
  const contactNameRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);

    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      let current = 'home';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        current = 'contact';
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = useCallback((href: string, focusContact = false) => {
    const targetId = href.replace('#', '');
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (focusContact) {
      window.setTimeout(() => {
        contactNameRef.current?.focus({ preventScroll: true });
      }, 350);
    }
  }, []);

  const handleSelectService = useCallback(
    (serviceTitle: string) => {
      setPrefilledSubject(serviceTitle);
      scrollToSection('#contact', true);
    },
    [scrollToSection]
  );

  const handleDiscussProject = useCallback(
    (topic: string) => {
      setPrefilledSubject(topic);
      scrollToSection('#contact', true);
    },
    [scrollToSection]
  );

  const clearPrefill = useCallback(() => {
    setPrefilledSubject('');
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F1E9] text-[#171717]">
      <Header activeSection={activeSection} onNavigate={scrollToSection} />

      <main className="flex-1">
        <HeroSection
          onViewWork={() => scrollToSection('#projects')}
          onContactClick={() => scrollToSection('#contact', true)}
        />

        <AboutSection onOpenAboutModal={() => setAboutModalOpen(true)} />

        <ServicesSection onSelectService={handleSelectService} />

        <TechStackSection />

        <ProjectsSection onSelectProject={setSelectedProject} />

        <TestimonialsSection />

        <ContactSection
          nameInputRef={contactNameRef}
          prefilledSubject={prefilledSubject}
          onClearPrefill={clearPrefill}
        />
      </main>

      <Footer onNavigate={(href) => scrollToSection(href)} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onDiscussProject={handleDiscussProject}
      />

      <AboutModal
        open={aboutModalOpen}
        onClose={() => setAboutModalOpen(false)}
        onContactClick={() => scrollToSection('#contact', true)}
      />
    </div>
  );
}
