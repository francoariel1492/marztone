import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Wordmark } from '@/components/common/Wordmark';
import { LanguageSelector } from '@/components/common/LanguageSelector';
import { ThemeSelector } from '@/components/common/ThemeSelector';
import { NAV_ITEMS, scrollToSection } from './navigation';
import type { SiteSettings } from '@/types';

export function Header({ settings, activeSection }: { settings?: SiteSettings; activeSection: string }) {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const overHero = pathname === '/' && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const navigate = (id: string) => {
    setOpen(false);
    if (pathname === '/') scrollToSection(id);
  };

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${overHero ? 'bg-gradient-to-b from-charcoal-950/60 to-transparent' : 'border-b border-wood-500/10 bg-cream-100/95 backdrop-blur-md dark:bg-charcoal-950/95'}`}>
      <nav aria-label={t('footer.quickNav')} className="relative mx-auto flex h-24 max-w-7xl items-center justify-between px-6 sm:px-8">
        <Link to="/#hero" onClick={() => navigate('hero')} aria-label="MarzTone">
          <Wordmark logoUrl={settings?.logoUrl} size="md" onDark={overHero} />
        </Link>
        <ul className="hidden items-center gap-8 lg:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <Link to={`/#${item.id}`} onClick={() => navigate(item.id)} aria-current={pathname === '/' && activeSection === item.id ? 'location' : undefined}
                className={`border-b border-transparent py-2 text-[11px] font-medium uppercase tracking-[0.13em] transition-colors hover:border-copper-500 ${overHero ? 'text-cream-100' : 'text-wood-800 dark:text-cream-100'}`}>
                {t(item.labelKey)}
              </Link>
            </li>
          ))}
        </ul>
        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSelector onDark={overHero} />
          <ThemeSelector onDark={overHero} />
        </div>
        <button type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="mobile-menu"
          aria-label={open ? t('common.close') : t('common.menu')}
          className={`p-2 lg:hidden ${overHero ? 'text-cream-100' : 'text-wood-900 dark:text-cream-100'}`}>
          {open ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>
      {open && (
        <div id="mobile-menu" className="border-t border-wood-500/15 bg-cream-100 px-6 pb-8 dark:bg-charcoal-950 lg:hidden">
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.id} className="border-b border-wood-500/15">
                <Link to={`/#${item.id}`} onClick={() => navigate(item.id)} className="block py-4 font-display text-2xl text-wood-900 dark:text-cream-100">
                  {t(item.labelKey)}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex items-center gap-3"><LanguageSelector /><ThemeSelector /></div>
        </div>
      )}
    </header>
  );
}
