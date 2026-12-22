import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { PageSection } from '@/types';
import { useCategories, useInstruments } from '@/hooks/usePublicContent';
import { useLocalizedContent } from '@/hooks/useLocalizedContent';
import { SectionTitle } from '@/components/common/SectionTitle';
import { SectionShell } from '@/components/common/SectionShell';
import { EmptyState, ErrorState, LoadingSpinner } from '@/components/common/States';
import { InstrumentCard } from '@/components/cards/InstrumentCard';

export function InstrumentsSection({ section }: { section?: PageSection }) {
  const { t } = useTranslation();
  const { pick } = useLocalizedContent();
  const [category, setCategory] = useState<string>('all');

  const { data: categories } = useCategories();
  const { data, isLoading, isError } = useInstruments(category);

  return (
    <SectionShell id="instruments" section={section}>
      {({ onDark, center }) => (
        <>
          <SectionTitle
            eyebrow={section ? (pick(section, 'subtitle') as string) : undefined}
            title={section ? (pick(section, 'title') as string) : t('instruments.title')}
            center={center}
            onDark={onDark}
          />

          <div className="mb-10 flex flex-wrap gap-2">
            <FilterButton active={category === 'all'} onClick={() => setCategory('all')}>
              {t('common.all')}
            </FilterButton>
            {categories?.map((cat) => (
              <FilterButton
                key={cat.id}
                active={category === cat.slug}
                onClick={() => setCategory(cat.slug)}
              >
                {pick(cat, 'name') as string}
              </FilterButton>
            ))}
          </div>

          {isLoading ? (
            <LoadingSpinner />
          ) : isError ? (
            <ErrorState />
          ) : data && data.data.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {data.data.map((instrument) => (
                <InstrumentCard key={instrument.id} instrument={instrument} />
              ))}
            </div>
          ) : (
            <EmptyState />
          )}

        </>
      )}
    </SectionShell>
  );
}

function FilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`border-b px-1 py-2 text-xs font-medium uppercase tracking-[0.12em] transition-colors ${
        active
          ? 'border-copper-500 text-wood-900 dark:text-cream-100'
          : 'border-transparent text-wood-700 hover:text-copper-500 dark:text-cream-200'
      }`}
    >
      {children}
    </button>
  );
}
