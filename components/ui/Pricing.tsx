'use client';
import { Link } from '@/navigation';
import { useTranslations } from 'next-intl';
import { trackEvent } from '@/lib/analytics';

export default function Pricing() {
  const t = useTranslations('Pricing');

  const packages = [
    {
      name: t('starter_name'),
      price: t('starter_price'),
      description: t('starter_desc'),
      features: [t('feature_one_page'), t('feature_responsive'), t('feature_whatsapp'), t('feature_launch')]
    },
    {
      name: t('site_name'),
      price: t('site_price'),
      description: t('site_desc'),
      features: [t('feature_pages'), t('feature_seo'), t('feature_form'), t('feature_support')],
      featured: true
    },
    {
      name: t('store_name'),
      price: t('store_price'),
      description: t('store_desc'),
      features: [t('feature_catalog'), t('feature_payments'), t('feature_products'), t('feature_support')]
    },
    {
      name: t('system_name'),
      price: t('system_price'),
      description: t('system_desc'),
      features: [t('feature_dashboard'), t('feature_automation'), t('feature_custom'), t('feature_support')]
    }
  ];

  return (
    <section id="pacotes" className="bg-slate-950 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.28em] text-cyan-400">{t('eyebrow')}</p>
          <h2 className="mb-6 text-4xl font-bold text-white md:text-5xl">
            {t.rich('title', {
              highlight: (chunks) => <span className="text-cyan-400">{chunks}</span>
            })}
          </h2>
          <p className="mx-auto max-w-3xl text-lg leading-8 text-slate-400">{t('subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
          {packages.map((pkg, index) => (
            <div
              key={pkg.name}
              className={`flex min-h-[420px] flex-col border p-6 transition-transform duration-300 md:hover:-translate-y-1 ${pkg.featured ? 'border-cyan-500/50 bg-cyan-500/10' : 'border-white/10 bg-white/5'}`}
            >
              {pkg.featured && <div className="mb-5 w-fit rounded-full bg-cyan-400 px-3 py-1 text-xs font-bold uppercase tracking-widest text-slate-950">{t('popular')}</div>}
              <h3 className="mb-3 text-2xl font-bold text-white">{pkg.name}</h3>
              <p className="mb-6 leading-7 text-slate-400">{pkg.description}</p>
              <div className="mb-8 text-3xl font-black text-white">{pkg.price}</div>
              <ul className="mb-8 space-y-3">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-sm text-slate-300">
                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-cyan-400" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link href="/contacto" onClick={() => trackEvent('pricing_click', { package: pkg.name })} className="mt-auto block w-full bg-white px-6 py-3 text-center font-bold text-slate-950 transition-colors hover:bg-cyan-400">
                {t('cta')}
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-8 border border-white/10 bg-white/[0.03] p-5 text-center">
          <p className="text-sm leading-7 text-slate-400">{t('pricing_note')}</p>
        </div>
      </div>
    </section>
  );
}
