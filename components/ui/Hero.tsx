'use client';
import Image from 'next/image';
import { Link } from '@/navigation';
import { trackEvent } from '@/lib/analytics';
import DigitalCommandPanel from './DigitalCommandPanel';

import { useTranslations } from 'next-intl';

export default function Hero() {
  const t = useTranslations('Hero');
  const proofPoints = [t('proof_1'), t('proof_2'), t('proof_3')];

  return (
    <section className="relative min-h-[88vh] flex items-center justify-center overflow-hidden bg-slate-950">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 text-center">
        <div>
          <div className="relative inline-block mb-6 group">
            {/* Minimalist Logo Backlight - Subtly reduced */}
            <div className="absolute inset-0 bg-white/5 blur-[45px] rounded-full scale-105" />
            
            <div className="relative w-[220px] h-[110px] md:w-[420px] md:h-[210px] flex items-center justify-center">
              {/* Layer 1: The Original Symbol (Left) */}
              <div className="relative w-full h-full" style={{ clipPath: 'inset(0 50% 0 0)' }}>
                <Image 
                  src="/logo.png" 
                  alt="ISLA Studio" 
                  fill 
                  sizes="(max-width: 768px) 220px, 420px"
                  className="object-contain"
                  priority 
                />
              </div>
              {/* Layer 2: The Golden Text (Right) */}
              <div className="absolute inset-0 w-full h-full" style={{ 
                clipPath: 'inset(0 0 0 45%)',
                filter: 'brightness(0) saturate(100%) invert(75%) sepia(50%) saturate(600%) hue-rotate(5deg) brightness(105%) contrast(105%)'
              }}>
                <Image 
                  src="/logo.png" 
                  alt="" 
                  fill 
                  sizes="(max-width: 768px) 220px, 420px"
                  className="object-contain"
                  priority 
                />
              </div>
            </div>
          </div>

          <p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-cyan-400">
            {t('eyebrow')}
          </p>

          <h1 className="mx-auto mb-5 max-w-5xl text-4xl font-black leading-tight text-white md:text-6xl lg:text-7xl">
            {t.rich('title', {
              highlight: (chunks) => <span className="text-cyan-400">{chunks}</span>
            })}
          </h1>

          <p className="text-lg md:text-xl text-slate-400 font-light max-w-3xl mx-auto mb-8">
            {t.rich('subtitle', {
              highlight: (chunks) => <span className="text-cyan-400 font-medium">{chunks}</span>
            })}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#portfolio" onClick={() => trackEvent('cta_click', { location: 'hero_solutions' })} className="px-10 py-4 bg-cyan-600 hover:bg-cyan-500 text-white font-medium rounded-full transition-all duration-300 shadow-lg shadow-cyan-900/20">{t('cta_portfolio')}</a>
            <Link href="/contacto" onClick={() => trackEvent('cta_click', { location: 'hero_quote' })} className="px-10 py-4 bg-transparent border border-white/10 hover:border-white/30 text-white font-medium rounded-full transition-all duration-300">{t('cta_start')}</Link>
          </div>

          <div className="mx-auto mt-8 flex max-w-4xl flex-wrap justify-center gap-3">
            {proofPoints.map((point) => (
              <span key={point} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-300">
                {point}
              </span>
            ))}
          </div>

          {/* Technical Metadata Accents */}
          <div className="mt-10 flex flex-wrap justify-center gap-6 text-[10px] uppercase tracking-[0.2em] text-slate-500 font-mono md:gap-10">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              WEB_READY
            </div>
            <div>SEO_BASE_INCLUDED</div>
            <div>WHATSAPP_CONNECTED</div>
          </div>

          <DigitalCommandPanel />
        </div>

        <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block">
          <div className="w-6 h-10 border-2 border-slate-800 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-cyan-400 rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
