import { SITE_CONFIG } from '../data/siteData';

export const smoothScrollTo = (id: string): void => {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

export const validateEmail = (email: string): boolean => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

export const cn = (...classes: (string | boolean | undefined)[]): string => {
  return classes.filter(Boolean).join(' ');
};

/** z88 email relay for this site's contact and newsletter forms. */
export const contactUrl = (): string => {
  const api = (import.meta.env.VITE_API_URL as string | undefined) || 'https://api.z88.tech';
  return `${api.replace(/\/$/, '')}/v1/sites/${SITE_CONFIG.handle}/contact`;
};

/** The creator's email, encrypted by the API. Sent back with every form message. */
export const contactToken = (): string =>
  (SITE_CONFIG.contact as { token?: string }).token ?? '';
