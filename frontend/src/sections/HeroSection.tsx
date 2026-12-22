import { useTranslation } from 'react-i18next';
import type { PageSection } from '@/types';
import { useLocalizedContent } from '@/hooks/useLocalizedContent';

export function HeroSection({ section }: { section?: PageSection }) {
  const { t } = useTranslation();
  const { pick } = useLocalizedContent();

  return (
    <section id="hero" className="relative flex min-h-[min(850px,100svh)] items-end overflow-hidden bg-charcoal-950 text-cream-100">
      {section?.imageUrl && (
        <img src={section.imageUrl} alt="" className="absolute inset-0 h-full w-full object-cover" fetchPriority="high" />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950/85 via-charcoal-950/55 to-charcoal-950/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/75 via-transparent to-charcoal-950/30" />
      <div className="relative mx-auto flex w-full max-w-7xl flex-col px-6 pb-20 pt-40 sm:px-8 lg:px-8 lg:pb-28">
        <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.28em] text-cream-200/80">
          MarzTone / {t('common.handmade')}
        </p>
        <h1 className="max-w-3xl font-display text-6xl font-medium leading-[0.94] tracking-tight sm:text-7xl lg:text-8xl">
          {section ? ((pick(section, 'subtitle') as string) || (pick(section, 'title') as string)) : 'MarzTone'}
        </h1>
        <p className="mt-7 max-w-md text-sm leading-7 text-cream-100/80 sm:text-base">
          {section ? pick(section, 'content') as string : ''}
        </p>
      </div>
    </section>
  );
}
