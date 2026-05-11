'use client';
import { useTranslations } from 'next-intl';

export default function Process() {
  const t = useTranslations('Process');

  const steps = [
    {
      num: '01',
      title: t('step_1'),
      description: t('step_1_desc'),
    },
    {
      num: '02',
      title: t('step_2'),
      description: t('step_2_desc'),
    },
    {
      num: '03',
      title: t('step_3'),
      description: t('step_3_desc'),
    },
    {
      num: '04',
      title: t('step_4'),
      description: t('step_4_desc'),
    },
  ];

  return (
    <section id="processo" className="py-20 bg-slate-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-14 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            {t.rich('title', {
              highlight: (chunks) => <span className="text-cyan-400">{chunks}</span>
            })}
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">{t('subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((s, idx) => (
            <div key={idx} className="relative group">
              <span className="text-6xl font-black text-white/5 absolute -top-10 left-0 group-hover:text-cyan-500/10 transition-colors duration-500">
                {s.num}
              </span>
              <div className="relative pt-4">
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors">{s.title}</h3>
                <p className="text-slate-400 leading-relaxed">{s.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
