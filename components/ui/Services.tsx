'use client'; 
import { useTranslations } from 'next-intl';
import { Link } from '@/navigation';
import { trackEvent } from '@/lib/analytics';

export default function Services() {
  const t = useTranslations('Services');

  const services = [
    {
      title: t('service_3'),
      description: t('service_3_desc'),
      href: '/sites-empresariais',
      icon: (
        <svg className="w-8 h-8 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
    },
    {
      title: t('service_4'),
      description: t('service_4_desc'),
      href: '/sistemas-de-gestao',
      icon: (
        <svg className="w-8 h-8 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
    {
      title: t('service_1'),
      description: t('service_1_desc'),
      href: '/sites-para-restaurantes',
      icon: (
        <svg className="w-8 h-8 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
    },
    {
      title: t('service_2'),
      description: t('service_2_desc'),
      href: '/lojas-online',
      icon: (
        <svg className="w-8 h-8 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
    },
  ];

  return (
    <section id="servicos" className="py-20 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            {t.rich('title', {
              highlight: (chunks) => <span className="text-cyan-400">{chunks}</span>
            })}
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">{t('subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((s, idx) => (
            <div
              key={idx} 
              className="relative p-7 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 hover:border-cyan-500/30 transition-all duration-500 group overflow-hidden md:backdrop-blur-sm md:hover:-translate-y-1"
            >
              <div className="absolute top-6 right-6 font-mono text-[10px] text-slate-500 tracking-widest uppercase">
                SVC_0{idx + 1}
              </div>
              <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-cyan-500/10 transition-colors">
                {s.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors">{s.title}</h3>
              <p className="text-slate-400 leading-relaxed">{s.description}</p>
              <Link href={s.href} onClick={() => trackEvent('service_page_click', { service: s.title })} className="mt-8 inline-flex text-sm font-bold text-cyan-400 transition-colors hover:text-cyan-300">
                {t('learn_more')}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
