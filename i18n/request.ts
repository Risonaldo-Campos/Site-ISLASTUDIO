import {notFound} from 'next/navigation';
import {getRequestConfig} from 'next-intl/server';
import {routing} from '../navigation';

export default getRequestConfig(async ({locale, requestLocale}) => {
  const requestLocaleValue = await requestLocale;
  const activeLocale = locale ?? requestLocaleValue;

  if (!activeLocale || !routing.locales.includes(activeLocale as any)) {
    notFound();
  }

  return {
    locale: activeLocale,
    messages: (await import(`../messages/${activeLocale}.json`)).default
  };
});
