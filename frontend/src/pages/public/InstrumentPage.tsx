import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { isAxiosError } from 'axios';
import { useInstrument, useSettings } from '@/hooks/usePublicContent';
import { useLocalizedContent } from '@/hooks/useLocalizedContent';
import { applyAppearance } from '@/hooks/useAppearance';
import { useSeo } from '@/hooks/useSeo';
import { whatsappFromSettings } from '@/utils/whatsapp';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ErrorState, LoadingSpinner } from '@/components/common/States';
import type { Instrument, SiteSettings } from '@/types';

export function InstrumentPage() {
  const { slug = '' } = useParams();
  const { data: settings } = useSettings();
  const { data: instrument, error, isLoading, isError } = useInstrument(slug);
  const { t } = useTranslation();
  useSeo(settings, instrument);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    if (settings) applyAppearance(settings);
  }, [settings]);

  return (
    <div className="public-site min-h-screen bg-cream-100 dark:bg-charcoal-950">
      <Header settings={settings} activeSection="" />
      <main className="section-pad public-page-top min-h-[65vh]">
        <Link to="/#instruments" className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-wood-700 transition-colors hover:text-copper-500 dark:text-cream-200">
          <ArrowLeft size={16} aria-hidden /> {t('instruments.back')}
        </Link>
        {isLoading ? (
          <div className="py-24"><LoadingSpinner /></div>
        ) : isError ? (
          isAxiosError(error) && error.response?.status === 404
            ? <p className="py-24">{t('instruments.notFound')}</p>
            : <div className="py-24"><ErrorState /></div>
        ) : instrument ? (
          <InstrumentDetail key={instrument.id} instrument={instrument} settings={settings} />
        ) : null}
      </main>
      <Footer settings={settings} />
    </div>
  );
}

function InstrumentDetail({ instrument, settings }: { instrument: Instrument; settings?: SiteSettings }) {
  const { t } = useTranslation();
  const { pick, isEn } = useLocalizedContent();
  const [active, setActive] = useState(0);
  const name = pick(instrument, 'name') as string;
  const gallery = [
    { src: instrument.mainImageUrl, alt: name },
    ...instrument.images.map((image) => ({ src: image.imageUrl, alt: pick(image, 'alt') as string })),
  ];
  const materials = pick(instrument, 'materials') as string | null;
  const specifications = pick(instrument, 'specifications') as string | null;
  const message = (pick(instrument, 'whatsappMessage') as string | null) || t('instruments.consultMessage', { name });
  const waUrl = settings ? whatsappFromSettings(settings, isEn, message) : undefined;

  return (
    <div className="mt-10 grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
      <div>
        <div className="aspect-[4/5] overflow-hidden bg-cream-200 dark:bg-charcoal-800">
          <img src={gallery[active].src} alt={gallery[active].alt} className="h-full w-full object-cover" />
        </div>
        {gallery.length > 1 && (
          <div className="mt-3 flex gap-3 overflow-x-auto pb-2">
            {gallery.map((image, index) => (
              <button key={`${image.src}-${index}`} type="button" onClick={() => setActive(index)}
                aria-label={t('instruments.photo', { number: index + 1 })} aria-pressed={active === index}
                className={`h-20 w-16 shrink-0 overflow-hidden border-b-2 ${active === index ? 'border-copper-500' : 'border-transparent'}`}>
                <img src={image.src} alt="" loading="lazy" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="lg:sticky lg:top-32">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-copper-600 dark:text-copper-400">
          {pick(instrument.category, 'name') as string} · {t(`instruments.status.${instrument.status}`)}
        </p>
        <h1 className="mt-4 text-5xl font-medium leading-none tracking-tight sm:text-6xl">{name}</h1>
        <p className="mt-6 whitespace-pre-line leading-7 text-wood-700 dark:text-cream-200/80">
          {pick(instrument, 'description') as string}
        </p>
        {instrument.price && <p className="mt-6 font-display text-2xl">{instrument.price} {instrument.currency}</p>}
        <dl className="mt-10">
          {materials && <DetailRow title={t('instruments.materials')} value={materials} />}
          {specifications && <DetailRow title={t('instruments.specifications')} value={specifications} />}
        </dl>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          {waUrl ? (
            <a href={waUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-6 bg-wood-900 px-6 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-cream-50 transition-colors hover:bg-wood-700 dark:bg-cream-100 dark:text-charcoal-950">
              {t('instruments.consultWhatsapp')} <ArrowUpRight size={16} aria-hidden />
            </a>
          ) : (
            <Link to="/#contact" className="inline-flex items-center gap-3 border-b border-current pb-2 text-sm">{t('common.consult')} <ArrowUpRight size={16} aria-hidden /></Link>
          )}
          {instrument.youtubeUrl && (
            <a href={instrument.youtubeUrl} target="_blank" rel="noopener noreferrer" className="border-b border-current pb-2 text-sm">
              {t('instruments.watchVideo')} <ArrowUpRight size={14} className="inline" aria-hidden />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function DetailRow({ title, value }: { title: string; value: string }) {
  return (
    <div className="border-t border-wood-500/20 py-5 dark:border-cream-200/20">
      <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-copper-600 dark:text-copper-400">{title}</dt>
      <dd className="mt-2 whitespace-pre-line text-sm leading-7 text-wood-700 dark:text-cream-200/80">{value}</dd>
    </div>
  );
}
