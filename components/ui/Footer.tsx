import Image from 'next/image';
import { getLocale, getTranslations } from 'next-intl/server';
import CookieSettingsButton from './CookieSettingsButton';

export default async function Footer() {
  const t = await getTranslations('Footer');
  const locale = await getLocale();
  
  return (
    <footer className="py-10 bg-slate-950 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-10">
        <div className="text-center md:text-left">
          <div className="relative w-48 h-24 mb-4 mx-auto md:mx-0">
            {/* Layer 1: Symbol (Original) */}
            <div className="relative w-full h-full" style={{ clipPath: 'inset(0 50% 0 0)' }}>
              <Image 
                src="/logo.png" 
                alt="ISLA STUDIO" 
                fill 
                sizes="(max-width: 768px) 100vw, 192px"
                className="object-contain"
              />
            </div>
            {/* Layer 2: Gold Text */}
            <div className="absolute inset-0 w-full h-full" style={{ 
              clipPath: 'inset(0 0 0 45%)',
              filter: 'brightness(0) saturate(100%) invert(75%) sepia(50%) saturate(600%) hue-rotate(5deg) brightness(105%) contrast(105%)'
            }}>
              <Image 
                src="/logo.png" 
                alt="" 
                fill 
                sizes="(max-width: 768px) 100vw, 192px"
                className="object-contain"
              />
            </div>
          </div>
          <p className="text-slate-500 text-sm">{t('copyright')}{new Date().getFullYear()}</p>
        </div>
        
        <div className="flex gap-10">
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-cyan-400 font-medium transition-colors">LinkedIn</a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-cyan-400 font-medium transition-colors">GitHub</a>
        </div>
        
        <div className="flex gap-6 text-xs text-slate-600 uppercase tracking-widest font-mono">
          <a href={`/${locale}/privacidade`} className="hover:text-slate-400 transition-colors">{t('privacy')}</a>
          <a href={`/${locale}/termos`} className="hover:text-slate-400 transition-colors">{t('terms')}</a>
          <CookieSettingsButton label={t('cookies')} />
        </div>
      </div>
    </footer>
  );
}
