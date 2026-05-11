'use client';
import { Link } from '@/navigation';
import { useTranslations } from 'next-intl';

export default function CompetitiveAdvantages() {
  const t = useTranslations('CompetitiveAdvantages');

  const advantages = [
    {
      market: t('market_1'),
      isla: t('isla_1'),
    },
    {
      market: t('market_2'),
      isla: t('isla_2'),
    },
    {
      market: t('market_3'),
      isla: t('isla_3'),
    },
    {
      market: t('market_4'),
      isla: t('isla_4'),
    },
  ];

  const proof = [t('proof_1'), t('proof_2'), t('proof_3'), t('proof_4')];

  return (
    <section id="diferencial" className="bg-slate-950 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.28em] text-cyan-400">{t('eyebrow')}</p>
            <h2 className="mb-6 text-4xl font-bold text-white md:text-5xl">
              {t.rich('title', {
                highlight: (chunks) => <span className="text-cyan-400">{chunks}</span>
              })}
            </h2>
            <p className="mb-8 text-lg leading-8 text-slate-400">{t('subtitle')}</p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {proof.map((item) => (
                <div key={item} className="border border-white/10 bg-white/[0.03] p-4 text-sm font-semibold text-slate-200">
                  {item}
                </div>
              ))}
            </div>
            <Link href="/contacto" className="mt-8 inline-flex bg-white px-8 py-4 font-bold text-slate-950 transition-colors hover:bg-cyan-400">
              {t('cta')}
            </Link>
          </div>

          <div className="border border-white/10 bg-white/[0.03]">
            <div className="grid grid-cols-1 border-b border-white/10 md:grid-cols-2">
              <div className="border-b border-white/10 p-5 md:border-b-0 md:border-r">
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-slate-500">{t('market_label')}</p>
              </div>
              <div className="p-5">
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-cyan-400">{t('isla_label')}</p>
              </div>
            </div>

            {advantages.map((item, index) => (
              <div key={item.market} className="grid grid-cols-1 border-b border-white/10 last:border-b-0 md:grid-cols-2">
                <div className="border-b border-white/10 p-5 md:border-b-0 md:border-r md:border-white/10">
                  <div className="mb-3 font-mono text-xs font-bold text-slate-600">PADRAO_0{index + 1}</div>
                  <p className="leading-7 text-slate-400">{item.market}</p>
                </div>
                <div className="bg-cyan-500/[0.06] p-5">
                  <div className="mb-3 font-mono text-xs font-bold text-cyan-400">ISLA_0{index + 1}</div>
                  <p className="leading-7 text-slate-100">{item.isla}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
