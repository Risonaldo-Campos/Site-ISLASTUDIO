'use client';
import { Link } from '@/navigation';
import { useTranslations } from 'next-intl';

export default function LaunchPlaybook() {
  const t = useTranslations('LaunchPlaybook');

  const steps = [
    { title: t('step_1_title'), text: t('step_1_text') },
    { title: t('step_2_title'), text: t('step_2_text') },
    { title: t('step_3_title'), text: t('step_3_text') },
    { title: t('step_4_title'), text: t('step_4_text') },
  ];

  const assets = [t('asset_1'), t('asset_2'), t('asset_3'), t('asset_4'), t('asset_5'), t('asset_6')];

  return (
    <section className="bg-slate-950 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.28em] text-cyan-400">{t('eyebrow')}</p>
            <h2 className="mb-6 text-4xl font-bold text-white md:text-5xl">
              {t.rich('title', {
                highlight: (chunks) => <span className="text-cyan-400">{chunks}</span>
              })}
            </h2>
            <p className="mb-10 max-w-3xl text-lg leading-8 text-slate-400">{t('subtitle')}</p>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {steps.map((step, index) => (
                <div key={step.title} className="border border-white/10 bg-white/5 p-6">
                  <div className="mb-5 font-mono text-xs font-bold tracking-[0.24em] text-cyan-400">PLAY_0{index + 1}</div>
                  <h3 className="mb-3 text-xl font-bold text-white">{step.title}</h3>
                  <p className="leading-7 text-slate-400">{step.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-cyan-500/30 bg-cyan-500/10 p-6 md:p-8">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-cyan-300">{t('box_eyebrow')}</p>
            <h3 className="mb-5 text-3xl font-bold text-white">{t('box_title')}</h3>
            <p className="mb-6 leading-7 text-slate-300">{t('box_text')}</p>
            <div className="space-y-3">
              {assets.map((asset) => (
                <div key={asset} className="flex gap-3 text-sm font-semibold text-slate-100">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-cyan-300" />
                  {asset}
                </div>
              ))}
            </div>
            <Link href="/contacto" className="mt-8 inline-flex w-full justify-center bg-white px-8 py-4 font-bold text-slate-950 transition-colors hover:bg-cyan-400">
              {t('cta')}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
