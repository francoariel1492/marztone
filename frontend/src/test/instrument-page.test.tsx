import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import '@/i18n';
import i18n from '@/i18n';
import { InstrumentCard } from '@/components/cards/InstrumentCard';
import { InstrumentPage } from '@/pages/public/InstrumentPage';
import type { Instrument } from '@/types';

const queries = vi.hoisted(() => ({
  instrument: vi.fn(),
  settings: vi.fn(),
}));

vi.mock('@/hooks/usePublicContent', () => ({
  useInstrument: queries.instrument,
  useSettings: queries.settings,
}));
vi.mock('@/hooks/useSeo', () => ({ useSeo: vi.fn() }));
vi.mock('@/hooks/useAppearance', () => ({ applyAppearance: vi.fn() }));
vi.mock('@/components/layout/Header', () => ({ Header: () => null }));
vi.mock('@/components/layout/Footer', () => ({ Footer: () => null }));

const instrument: Instrument = {
  id: '1', slug: 'modelo-uno', nameEs: 'Modelo uno', nameEn: 'Model one',
  descriptionEs: 'Instrumento artesanal', descriptionEn: 'Handmade instrument',
  materialsEs: 'Caoba', materialsEn: 'Mahogany',
  specificationsEs: 'Mástil: arce\nEscala: 25.5"', specificationsEn: 'Maple neck',
  status: 'MADE_TO_ORDER', price: null, currency: null, mainImageUrl: '/main.jpg',
  youtubeUrl: null, whatsappMessageEs: null, whatsappMessageEn: null, categoryId: '1',
  category: { id: '1', slug: 'guitarras', nameEs: 'Guitarras', nameEn: 'Guitars', displayOrder: 0, isActive: true },
  images: [{ id: '2', imageUrl: '/detail.jpg', altEs: 'Detalle del mástil', altEn: 'Neck detail', displayOrder: 0 }],
  isFeatured: false, isPublished: true, displayOrder: 0,
};

describe('instrumentos públicos', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('es');
    vi.stubGlobal('scrollTo', vi.fn());
    queries.settings.mockReturnValue({ data: { whatsappNumber: '549123', whatsappMessageEs: '', whatsappMessageEn: '' } });
    queries.instrument.mockReturnValue({ data: instrument, isLoading: false, isError: false });
  });

  it('enlaza cada tarjeta a su página', () => {
    render(<MemoryRouter><InstrumentCard instrument={instrument} /></MemoryRouter>);
    expect(screen.getByRole('link')).toHaveAttribute('href', '/instrumentos/modelo-uno');
  });

  it('muestra los datos cargados, cambia la fotografía y consulta por el modelo', () => {
    render(<MemoryRouter initialEntries={['/instrumentos/modelo-uno']}><Routes><Route path="/instrumentos/:slug" element={<InstrumentPage />} /></Routes></MemoryRouter>);
    expect(queries.instrument).toHaveBeenCalledWith('modelo-uno');
    expect(screen.getByText('Caoba')).toBeInTheDocument();
    expect(screen.getByText(/Mástil: arce/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ver fotografía 2' }));
    expect(screen.getByAltText('Detalle del mástil')).toHaveAttribute('src', '/detail.jpg');
    expect(screen.getByRole('link', { name: /Consultar por WhatsApp/ })).toHaveAttribute(
      'href', expect.stringContaining(encodeURIComponent('Modelo uno')),
    );
  });

  it('ofrece el formulario si no hay configuración de contacto', () => {
    queries.settings.mockReturnValue({ data: undefined });
    render(<MemoryRouter initialEntries={['/instrumentos/modelo-uno']}><Routes><Route path="/instrumentos/:slug" element={<InstrumentPage />} /></Routes></MemoryRouter>);
    expect(screen.getByRole('link', { name: 'Consultar' })).toHaveAttribute('href', '/#contact');
  });
});
