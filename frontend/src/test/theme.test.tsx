import { render, screen, fireEvent } from '@testing-library/react';
import { beforeEach, describe, it, expect, vi } from 'vitest';
import '@/i18n';
import { ThemeSelector } from '@/components/common/ThemeSelector';
import { ThemeProvider, useTheme } from '@/store/theme';

function ThemeProbe() {
  const { mode, isDark, setMode } = useTheme();
  return (
    <div>
      <span data-testid="mode">{mode}</span>
      <span data-testid="dark">{String(isDark)}</span>
      <button onClick={() => setMode('dark')}>dark</button>
      <button onClick={() => setMode('light')}>light</button>
    </div>
  );
}

describe('ThemeProvider', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('dark');
    vi.restoreAllMocks();
  });

  it('cambia a modo oscuro y aplica la clase dark', () => {
    render(
      <ThemeProvider>
        <ThemeProbe />
      </ThemeProvider>,
    );
    fireEvent.click(screen.getByText('dark'));
    expect(screen.getByTestId('mode').textContent).toBe('dark');
    expect(document.documentElement.classList.contains('dark')).toBe(true);

    fireEvent.click(screen.getByText('light'));
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });

  it('solo ofrece claro y oscuro', () => {
    render(<ThemeProvider><ThemeSelector /></ThemeProvider>);
    expect(screen.getAllByRole('button')).toHaveLength(2);
    fireEvent.click(screen.getByRole('button', { name: /oscuro|dark/i }));
    expect(document.documentElement).toHaveClass('dark');
  });

  it('convierte la preferencia anterior del sistema al tema actual', () => {
    localStorage.setItem('marztone-theme', 'system');
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    vi.spyOn(window, 'matchMedia').mockReturnValue({ ...media, matches: true });
    render(<ThemeProvider><ThemeProbe /></ThemeProvider>);
    expect(screen.getByTestId('mode')).toHaveTextContent('dark');
    expect(localStorage.getItem('marztone-theme')).toBe('dark');
    expect(document.documentElement).toHaveClass('dark');
  });
});
