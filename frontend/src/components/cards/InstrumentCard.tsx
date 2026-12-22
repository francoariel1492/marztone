import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import type { Instrument } from '@/types';
import { useLocalizedContent } from '@/hooks/useLocalizedContent';

export function InstrumentCard({ instrument }: { instrument: Instrument }) {
  const { t } = useTranslation();
  const { pick } = useLocalizedContent();

  return (
    <article className="group">
      <Link to={`/instrumentos/${encodeURIComponent(instrument.slug)}`} className="block">
        <div className="aspect-[4/5] overflow-hidden bg-cream-200 dark:bg-charcoal-800">
          <img
            src={instrument.mainImageUrl}
            alt={pick(instrument, 'name') as string}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
        </div>
        <div className="flex items-start justify-between gap-4 border-b border-wood-500/20 py-5 dark:border-cream-200/20">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-copper-600 dark:text-copper-400">
              {pick(instrument.category, 'name') as string} · {t(`instruments.status.${instrument.status}`)}
            </p>
            <h3 className="mt-2 text-3xl text-wood-900 dark:text-cream-100">{pick(instrument, 'name') as string}</h3>
            <p className="mt-2 line-clamp-2 max-w-md text-sm leading-relaxed text-wood-700 dark:text-cream-200/70">
              {pick(instrument, 'description') as string}
            </p>
          </div>
          <ArrowUpRight size={20} className="mt-2 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden />
        </div>
      </Link>
    </article>
  );
}
