import {createNavigation} from 'next-intl/navigation';
import {defineRouting} from 'next-intl/routing';

export const locales = ['en', 'pt'] as const;
export const localePrefix = 'always'; // Change to as-needed or never if not using [locale] folder

export const routing = defineRouting({
  locales,
  defaultLocale: 'pt',
  localePrefix
});

export const {Link, redirect, usePathname, useRouter} =
  createNavigation(routing);
