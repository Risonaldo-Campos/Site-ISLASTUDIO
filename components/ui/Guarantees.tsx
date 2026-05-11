'use client';
import { useTranslations } from 'next-intl';

export default function Guarantees() {
  const t = useTranslations('Guarantees');

  const guarantees = [
    { label: t('response'), value: t('response_value') },
    { label: t('quote'), value: t('quote_value') },
    { label: t('clarity'), value: t('clarity_value') },
    { label: t('support'), value: t('support_value') }
  ];

  return (
    <section className="border-y border-white/5 bg-slate-950 py-10">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-6 sm:grid-cols-2 lg:grid-cols-4">
        {guarantees.map((item) => (
          <div key={item.label} className="border border-white/10 bg-white/[0.03] p-5">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-cyan-400">{item.label}</p>
            <p className="text-sm font-semibold text-white">{item.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
