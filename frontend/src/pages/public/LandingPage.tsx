import { useSettings, useSections } from '@/hooks/usePublicContent';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import type { ComponentType } from 'react';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useSeo } from '@/hooks/useSeo';
import { applyAppearance } from '@/hooks/useAppearance';
import { useLocalizedContent } from '@/hooks/useLocalizedContent';
import { whatsappFromSettings } from '@/utils/whatsapp';
import type { PageSection, SiteSettings } from '@/types';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppButton } from '@/components/common/WhatsAppButton';
import { BackToTopButton } from '@/components/common/BackToTopButton';
import { HeroSection } from '@/sections/HeroSection';
import { AboutSection } from '@/sections/AboutSection';
import { WorkshopSection } from '@/sections/WorkshopSection';
import { InstrumentsSection } from '@/sections/InstrumentsSection';
import { ContactSection } from '@/sections/ContactSection';
import { CustomSection } from '@/sections/CustomSection';
import { ErrorState, LoadingSpinner } from '@/components/common/States';

type SectionProps = { section: PageSection; settings?: SiteSettings };

// Mapa key → componente. El orden y la visibilidad vienen de la base de datos.
// Las secciones sin componente propio (creadas por el admin) usan CustomSection.
const SECTION_COMPONENTS: Record<string, ComponentType<SectionProps>> = {
  hero: HeroSection,
  about: AboutSection,
  workshop: WorkshopSection,
  instruments: InstrumentsSection,
  contact: ContactSection,
};

export function LandingPage() {
  const { data: settings } = useSettings();
  const { data: sections, isLoading, isError } = useSections();
  const location = useLocation();
  const activeSection = useActiveSection(sections);
  const { isEn } = useLocalizedContent();
  useSeo(settings);

  useEffect(() => {
    if (settings) {
      applyAppearance(settings);
    }
  }, [settings]);

  useEffect(() => {
    if (sections && location.hash) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    }
  }, [sections, location.hash]);

  const waUrl = settings ? whatsappFromSettings(settings, isEn) : '#';

  const ordered = [...(sections ?? [])]
    .filter((s) => s.isVisible && s.key !== 'artists')
    .sort((a, b) => a.displayOrder - b.displayOrder);

  return (
    <div className="public-site min-h-screen bg-cream-100 dark:bg-charcoal-950">
      <Header settings={settings} activeSection={activeSection} />
      <main>
        {isLoading && <div className="section-pad public-page-top"><LoadingSpinner /></div>}
        {isError && <div className="section-pad public-page-top"><ErrorState /></div>}
        {ordered.map((section) => {
          const Component = SECTION_COMPONENTS[section.key] ?? CustomSection;
          return <Component key={section.id} section={section} settings={settings} />;
        })}
      </main>
      <Footer settings={settings} />
      {settings && <WhatsAppButton url={waUrl} label="WhatsApp" variant="floating" />}
      <BackToTopButton />
    </div>
  );
}
