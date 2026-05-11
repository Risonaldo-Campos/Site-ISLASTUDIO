import type { Metadata } from 'next';

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://islastudio.pt').replace(/\/$/, '');
export const locales = ['pt', 'en'] as const;
export type Locale = (typeof locales)[number];

export const serviceSlugs = [
  'sites-para-restaurantes',
  'lojas-online',
  'sites-empresariais',
  'sistemas-de-gestao'
] as const;

export const localizedPath = (locale: Locale | string, path = '') => {
  const normalizedPath = path ? `/${path.replace(/^\/+/, '')}` : '';
  return `/${locale}${normalizedPath}`;
};

export const absoluteUrl = (locale: Locale | string, path = '') => `${siteUrl}${localizedPath(locale, path)}`;

export function localizedAlternates(locale: Locale | string = 'pt', path = ''): Metadata['alternates'] {
  return {
    canonical: absoluteUrl(locale, path),
    languages: {
      pt: absoluteUrl('pt', path),
      en: absoluteUrl('en', path),
      'x-default': absoluteUrl('pt', path)
    }
  };
}
