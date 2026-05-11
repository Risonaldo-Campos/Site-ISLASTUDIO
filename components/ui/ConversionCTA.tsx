'use client';
import { Link } from '@/navigation';
import { useTranslations } from 'next-intl';

type ConversionCTAProps = {
  variant?: 'compact' | 'final';
};

export default function ConversionCTA({ variant = 'compact' }: ConversionCTAProps) {
  const t = useTranslations('ConversionCTA');

  return (
    <section className={`bg-slate-950 ${variant === 'final' ? 'py-20' : 'py-10'}`}>
      <div className="mx-auto max-w-7xl px-6">
        <div className="border border-cyan-500/30 bg-cyan-500/10 p-6 md:flex md:items-center md:justify-between md:gap-8 md:p-8">
          <div className="max-w-3xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-cyan-300">{t('eyebrow')}</p>
            <h2 className={`${variant === 'final' ? 'text-4xl md:text-5xl' : 'text-2xl md:text-3xl'} font-bold text-white`}>
              {variant === 'final' ? t('final_title') : t('title')}
            </h2>
            <p className="mt-4 leading-7 text-slate-300">{variant === 'final' ? t('final_text') : t('text')}</p>
          </div>
          <Link href="/contacto" className="mt-8 inline-flex shrink-0 bg-white px-8 py-4 font-bold text-slate-950 transition-colors hover:bg-cyan-400 md:mt-0">
            {t('cta')}
          </Link>
        </div>
      </div>
    </section>
  );
}
