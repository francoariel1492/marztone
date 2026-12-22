export interface NavItem {
  id: string;
  labelKey: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'instruments', labelKey: 'nav.instruments' },
  { id: 'about', labelKey: 'nav.about' },
  { id: 'workshop', labelKey: 'nav.workshop' },
  { id: 'contact', labelKey: 'nav.contact' },
];

export const HEADER_OFFSET = 96;

export function scrollToSection(id: string): void {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
  window.scrollTo({ top, behavior: 'smooth' });
}
