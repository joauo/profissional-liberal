import { useCallback, useEffect, useState, type ReactElement } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { getLocalizacaoResumo, getVisibleNavLinks, siteConfig } from './siteConfig';

export default function App(): ReactElement {
  const [activeSection, setActiveSection] = useState<string>('inicio');

  useEffect(() => {
    const localizacao = getLocalizacaoResumo();
    const pageTitle = `${siteConfig.nome} | ${siteConfig.profissao} em ${localizacao}`;
    document.title = pageTitle;

    const registroSuffix = siteConfig.registro.trim() ? ` (${siteConfig.registro})` : '';
    const descriptionText = `${siteConfig.subtituloHero} Atendimento com ${siteConfig.nome}${registroSuffix} em ${localizacao}.`;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', descriptionText);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', pageTitle);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', descriptionText);
    }
  }, []);

  useEffect(() => {
    const sectionIds = getVisibleNavLinks().map((item) => item.id);

    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      let current: string = 'inicio';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        current = 'contato';
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = useCallback((href: string) => {
    const targetId = href.replace('#', '');
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F0E8] text-[#1A1A1A]">
      <Header activeSection={activeSection} onNavigate={scrollToSection} />

      <main className="flex-1">
        <HeroSection onViewServices={() => scrollToSection('#servicos')} />
        <AboutSection />
        <ServicesSection />
        <HowItWorksSection />
        {siteConfig.mostrarDepoimentos && <TestimonialsSection />}
        <FaqSection />
        <ContactSection />
      </main>

      <Footer onNavigate={scrollToSection} />
      <FloatingWhatsApp />
    </div>
  );
}
