'use client';
import { useTranslations } from 'next-intl';

export default function SocialProof() {
  const t = useTranslations('SocialProof');
  const benefits = [
    { title: t('benefit_1_title'), text: t('benefit_1_text') },
    { title: t('benefit_2_title'), text: t('benefit_2_text') },
    { title: t('benefit_3_title'), text: t('benefit_3_text') }
  ];
  const deliverables = [
    t('deliverable_1'),
    t('deliverable_2'),
    t('deliverable_3'),
    t('deliverable_4'),
    t('deliverable_5'),
    t('deliverable_6'),
    t('deliverable_7'),
    t('deliverable_8')
  ];
  const pipeline = ['Entrada', 'Interesse', 'Pedido', 'Follow-up'];

  return (
    <section className="py-20 bg-slate-950 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12 text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.28em] text-cyan-400">{t('eyebrow')}</p>
          <h2 className="mx-auto mb-6 max-w-4xl text-4xl font-bold text-white md:text-5xl">
            {t('title')}
          </h2>
          <p className="mx-auto max-w-3xl text-lg leading-8 text-slate-400">
            {t('subtitle')}
          </p>
        </div>

        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {deliverables.map((item) => (
            <span key={item} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-300">
              {item}
            </span>
          ))}
        </div>

        <div className="mb-10 grid grid-cols-1 overflow-hidden border border-white/10 bg-white/[0.03] md:grid-cols-4">
          {pipeline.map((item, index) => (
            <div key={item} className="border-b border-white/10 p-5 md:border-b-0 md:border-r md:last:border-r-0">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-cyan-400">0{index + 1}</span>
                <span className="h-2 w-2 rounded-full bg-cyan-400/70" />
              </div>
              <p className="text-lg font-bold text-white">{item}</p>
              <div className="mt-4 h-1 overflow-hidden bg-white/10">
                <div className="h-full bg-cyan-400" style={{ width: `${45 + index * 15}%` }} />
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {benefits.map((benefit, idx) => (
            <div
              key={benefit.title}
              className="relative overflow-hidden border border-white/10 bg-white/5 p-6 transition-colors hover:border-cyan-500/30 hover:bg-white/10"
            >
              <div className="absolute right-0 top-0 h-24 w-24 bg-cyan-400/5 blur-2xl" />
              <div className="mb-6 font-mono text-xs font-bold tracking-[0.25em] text-cyan-400">0{idx + 1}</div>
              <h3 className="mb-4 text-2xl font-bold text-white">{benefit.title}</h3>
              <p className="leading-7 text-slate-400">{benefit.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
