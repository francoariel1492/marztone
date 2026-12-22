import { useTranslation } from 'react-i18next';
import type { PageSection } from '@/types';
import { useWorkshop } from '@/hooks/usePublicContent';
import { useLocalizedContent } from '@/hooks/useLocalizedContent';
import { SectionTitle } from '@/components/common/SectionTitle';
import { SectionShell } from '@/components/common/SectionShell';
import { ImageGallery } from '@/components/common/ImageGallery';
import { EmptyState, ErrorState, LoadingSpinner } from '@/components/common/States';

const PROCESS_STEPS_ES = [
  'Diseño y asesoramiento',
  'Selección de materiales',
  'Construcción',
  'Electrónica y componentes',
  'Terminaciones',
  'Ajuste y pruebas finales',
  'Entrega',
];
const PROCESS_STEPS_EN = [
  'Design & consulting',
  'Material selection',
  'Building',
  'Electronics & components',
  'Finishes',
  'Setup & final testing',
  'Delivery',
];

export function WorkshopSection({ section }: { section?: PageSection }) {
  const { data, isLoading, isError } = useWorkshop();
  const { pick, isEn } = useLocalizedContent();
  const { t } = useTranslation();
  const steps = isEn ? PROCESS_STEPS_EN : PROCESS_STEPS_ES;

  const images = (data ?? []).map((img) => ({
    src: img.imageUrl,
    alt: pick(img, 'alt') as string,
  }));

  return (
    <SectionShell id="workshop" section={section} defaultBg="bg-cream-50 dark:bg-charcoal-900">
      {({ onDark, center }) => (
        <>
          <SectionTitle
            eyebrow={section ? (pick(section, 'subtitle') as string) : undefined}
            title={section ? (pick(section, 'title') as string) : t('nav.workshop')}
            center={center}
            onDark={onDark}
          />
          {section && pick(section, 'content') && (
            <p className={`mx-auto mb-10 max-w-2xl text-center leading-relaxed ${onDark ? 'text-cream-100/80' : 'text-wood-700 dark:text-cream-200/80'}`}>
              {pick(section, 'content') as string}
            </p>
          )}

          <ol className="mb-12 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <li
                key={step}
                className="flex items-center gap-4 border-t border-wood-500/20 py-5 dark:border-cream-200/20"
              >
                <span className="font-display text-2xl text-copper-600 dark:text-copper-400">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className={`text-sm font-medium ${onDark ? 'text-cream-100' : 'text-wood-800 dark:text-cream-100'}`}>{step}</span>
              </li>
            ))}
          </ol>

          {isLoading ? (
            <LoadingSpinner />
          ) : isError ? (
            <ErrorState />
          ) : images.length ? (
            <ImageGallery images={images} />
          ) : (
            <EmptyState />
          )}
        </>
      )}
    </SectionShell>
  );
}
