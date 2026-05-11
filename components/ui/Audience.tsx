'use client';
import { Link } from '@/navigation';
import { useTranslations } from 'next-intl';

export default function Audience() {
  const t = useTranslations('Audience');

  const audiences = [
    { title: t('company_title'), text: t('company_text'), points: [t('company_1'), t('company_2'), t('company_3')] },
    { title: t('service_title'), text: t('service_text'), points: [t('service_1'), t('service_2'), t('service_3')] },
    { title: t('restaurant_title'), text: t('restaurant_text'), points: [t('restaurant_1'), t('restaurant_2'), t('restaurant_3')] },
    { title: t('store_title'), text: t('store_text'), points: [t('store_1'), t('store_2'), t('store_3')] }
  ];

  return (
    <section className="bg-slate-950 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 max-w-4xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.28em] text-cyan-400">{t('eyebrow')}</p>
          <h2 className="mb-6 text-4xl font-bold text-white md:text-5xl">
            {t.rich('title', {
              highlight: (chunks) => <span className="text-cyan-400">{chunks}</span>
            })}
          </h2>
          <p className="text-lg leading-8 text-slate-400">{t('subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {audiences.map((audience, index) => (
            <div
              key={audience.title}
              className="border border-white/10 bg-white/5 p-6 transition-colors hover:border-cyan-500/30 hover:bg-white/10"
            >
              <div className="mb-5 font-mono text-xs font-bold tracking-[0.24em] text-slate-500">FIT_0{index + 1}</div>
              <h3 className="mb-4 text-2xl font-bold text-white">{audience.title}</h3>
              <p className="mb-6 leading-7 text-slate-400">{audience.text}</p>
              <div className="space-y-3">
                {audience.points.map((point) => (
                  <div key={point} className="flex gap-3 text-sm text-slate-300">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-cyan-400" />
                    {point}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <Link href="/contacto" className="inline-flex bg-white px-8 py-4 font-bold text-slate-950 transition-colors hover:bg-cyan-400">
            {t('cta')}
          </Link>
        </div>
      </div>
    </section>
  );
}
