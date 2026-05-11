'use client';
import { useState, useEffect } from 'react';
import { setCookie, getCookie } from 'cookies-next';
import { useLocale, useTranslations } from 'next-intl';

type CookiePrefs = { necessary: true; analytics: boolean };
const COOKIE_MAX_AGE = 180 * 24 * 60 * 60;

export default function CookieConsent() {
  const t = useTranslations('CookieConsent');
  const [show, setShow] = useState(false);
  const [prefs, setPrefs] = useState<CookiePrefs>({ necessary: true, analytics: false });
  const locale = useLocale();

  useEffect(() => {
    const syncFromCookie = () => {
      const consent = getCookie('cookie_consent');
      if (!consent || typeof consent !== 'string') {
        setShow(true);
        return;
      }

      try {
        const parsed = JSON.parse(consent) as Partial<CookiePrefs>;
        setPrefs({ necessary: true, analytics: Boolean(parsed.analytics) });
      } catch {
        setPrefs({ necessary: true, analytics: false });
      }
    };

    syncFromCookie();
    const openPreferences = () => {
      syncFromCookie();
      setShow(true);
    };
    window.addEventListener('cookie-consent-open', openPreferences);
    return () => window.removeEventListener('cookie-consent-open', openPreferences);
  }, []);

  const accept = (selected: CookiePrefs) => {
    setCookie(
      'cookie_consent',
      JSON.stringify({ ...selected, updatedAt: new Date().toISOString(), version: 1 }),
      { maxAge: COOKIE_MAX_AGE, path: '/', secure: process.env.NODE_ENV === 'production', sameSite: 'strict' }
    );
    setShow(false);
    window.dispatchEvent(new Event('cookie-consent-updated'));
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-neutral-900 border-t border-neutral-800 p-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex-1">
          <h3 className="text-white font-semibold mb-2">{t('title')}</h3>
          <p className="text-neutral-400 text-sm mb-4">{t('description')} <a href={`/${locale}/privacidade`} className="text-cyan-400 hover:underline ml-1">{t('learn_more')}</a></p>
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={prefs.necessary} disabled className="w-4 h-4 rounded border-neutral-700 text-cyan-500 disabled:opacity-50" /><span className="text-neutral-300">{t('necessary')}</span></label>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={prefs.analytics} onChange={e => setPrefs(p => ({ ...p, analytics: e.target.checked }))} className="w-4 h-4 rounded border-neutral-700 text-cyan-500" /><span className="text-neutral-300">{t('analytics')}</span></label>
          </div>
        </div>
        <div className="flex gap-3">
          <button onClick={() => accept(prefs)} className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-neutral-950 font-semibold rounded-sm transition-colors">{t('accept_selected')}</button>
          <button onClick={() => accept({ necessary: true, analytics: false })} className="px-6 py-3 border border-neutral-700 hover:border-neutral-600 text-white font-semibold rounded-sm transition-colors">{t('reject_optional')}</button>
        </div>
      </div>
    </div>
  );
}
