import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import '@/i18n';
import i18n from '@/i18n';
import { ContactForm } from '@/components/forms/ContactForm';
import { publicApi } from '@/api/public';

vi.mock('@/api/public', () => ({
  publicApi: { sendContact: vi.fn().mockResolvedValue({ success: true }) },
}));

describe('formulario de contacto', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('es');
    vi.clearAllMocks();
  });

  it('envía una consulta válida sin casilla de consentimiento', async () => {
    render(
      <QueryClientProvider client={new QueryClient()}>
        <ContactForm />
      </QueryClientProvider>,
    );
    expect(screen.queryByRole('checkbox')).not.toBeInTheDocument();
    fireEvent.change(screen.getByLabelText('Nombre'), { target: { value: 'Prueba' } });
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'test@example.com' } });
    fireEvent.change(screen.getByLabelText('Asunto'), { target: { value: 'Consulta' } });
    fireEvent.change(screen.getByLabelText('Mensaje'), { target: { value: 'Quisiera consultar por un instrumento.' } });
    fireEvent.click(screen.getByRole('button', { name: 'Enviar mensaje' }));
    await waitFor(() => expect(publicApi.sendContact).toHaveBeenCalledOnce());
    expect(publicApi.sendContact).toHaveBeenCalledWith(expect.objectContaining({
      name: 'Prueba', language: 'ES',
    }));
    expect(vi.mocked(publicApi.sendContact).mock.calls[0][0]).not.toHaveProperty('consent');
    expect(await screen.findByRole('status')).toHaveTextContent('mensaje fue enviado');
  });
});
