'use client';
import { Link } from '@/navigation';
import { useTranslations } from 'next-intl';
import { trackEvent } from '@/lib/analytics';

function SolutionMockup({ type }: { type: 'restaurant' | 'store' | 'company' }) {
  if (type === 'restaurant') {
    return (
      <div className="absolute inset-0 bg-slate-900 p-6 md:bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.22),transparent_28%),linear-gradient(135deg,#0f172a,#111827)]">
        <div className="mx-auto flex h-full max-w-[260px] flex-col rounded-[28px] border border-white/15 bg-slate-950 p-4 shadow-none md:shadow-2xl">
          <div className="mb-4 flex items-center justify-between">
            <div className="h-3 w-20 rounded-full bg-cyan-400/70" />
            <div className="h-7 w-7 rounded-full bg-white/10" />
          </div>
          <div className="mb-4 h-20 rounded-2xl bg-gradient-to-br from-cyan-400/30 to-white/10" />
          <div className="space-y-3">
            {[0, 1, 2].map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
                <div className="h-10 w-10 rounded-lg bg-cyan-400/20" />
                <div className="flex-1 space-y-2">
                  <div className="h-2 w-2/3 rounded-full bg-white/25" />
                  <div className="h-2 w-1/3 rounded-full bg-white/10" />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-auto rounded-xl bg-green-500 px-4 py-3 text-center text-xs font-black text-white">RESERVAR</div>
        </div>
      </div>
    );
  }

  if (type === 'store') {
    return (
      <div className="absolute inset-0 bg-slate-900 p-6 md:bg-[radial-gradient(circle_at_75%_10%,rgba(34,211,238,0.2),transparent_28%),linear-gradient(135deg,#111827,#020617)]">
        <div className="rounded-2xl border border-white/10 bg-slate-950/90 p-4 shadow-none md:shadow-2xl">
          <div className="mb-4 flex items-center justify-between">
            <div className="h-3 w-24 rounded-full bg-cyan-400/70" />
            <div className="flex gap-2">
              <div className="h-7 w-7 rounded-full bg-white/10" />
              <div className="h-7 w-12 rounded-full bg-cyan-400/30" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[0, 1, 2, 3].map((item) => (
              <div key={item} className="rounded-xl bg-white/5 p-3">
                <div className="mb-3 h-20 rounded-lg bg-gradient-to-br from-cyan-400/25 to-white/10" />
                <div className="mb-2 h-2 rounded-full bg-white/25" />
                <div className="flex items-center justify-between">
                  <div className="h-2 w-10 rounded-full bg-white/10" />
                  <div className="h-6 w-12 rounded-full bg-cyan-400/40" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 bg-slate-900 p-6 md:bg-[radial-gradient(circle_at_25%_15%,rgba(34,211,238,0.2),transparent_30%),linear-gradient(135deg,#020617,#111827)]">
      <div className="h-full rounded-2xl border border-white/10 bg-slate-950/90 p-4 shadow-none md:shadow-2xl">
        <div className="mb-5 flex gap-2">
          <div className="h-3 w-3 rounded-full bg-red-400/60" />
          <div className="h-3 w-3 rounded-full bg-yellow-400/60" />
          <div className="h-3 w-3 rounded-full bg-green-400/60" />
        </div>
        <div className="mb-5 grid grid-cols-[1fr_90px] gap-4">
          <div>
            <div className="mb-3 h-4 w-3/4 rounded-full bg-white/25" />
            <div className="mb-2 h-2 rounded-full bg-white/10" />
            <div className="h-2 w-2/3 rounded-full bg-white/10" />
          </div>
          <div className="rounded-xl bg-cyan-400/20" />
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className="h-20 rounded-xl bg-white/5" />
          <div className="h-20 rounded-xl bg-cyan-400/15" />
          <div className="h-20 rounded-xl bg-white/5" />
        </div>
        <div className="mt-4 rounded-xl border border-cyan-400/30 bg-cyan-400/10 p-3">
          <div className="h-2 w-1/2 rounded-full bg-cyan-300/70" />
        </div>
      </div>
    </div>
  );
}

export default function PortfolioGrid() {
  const t = useTranslations('Portfolio');

  const projects = [
    { id: '3', title: t('project_3_title'), category: t('project_3_category'), description: t('project_3_desc'), stack: [t('tag_website'), t('tag_forms'), t('tag_google'), t('tag_automation')], metric: t('project_3_metric'), mockup: 'company' as const },
    { id: '2', title: t('project_2_title'), category: t('project_2_category'), description: t('project_2_desc'), stack: [t('tag_catalog'), t('tag_payments'), t('tag_stock'), t('tag_seo')], metric: t('project_2_metric'), mockup: 'store' as const },
    { id: '1', title: t('project_1_title'), category: t('project_1_category'), description: t('project_1_desc'), stack: [t('tag_menu'), t('tag_bookings'), t('tag_whatsapp'), t('tag_panel')], metric: t('project_1_metric'), mockup: 'restaurant' as const },
  ];

  return (
    <section id="portfolio" className="py-20 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            {t.rich('title', {
              highlight: (chunks) => <span className="text-cyan-400">{chunks}</span>
            })}
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">{t('subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="group relative bg-slate-900 rounded-3xl overflow-hidden border border-white/5 hover:border-cyan-500/30 transition-all duration-500 md:hover:-translate-y-2">
              <div className="relative h-64 overflow-hidden">
                <SolutionMockup type={project.mockup} />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/5 to-transparent opacity-30" />
                <div className="absolute bottom-5 left-5 right-5 border border-white/10 bg-slate-950/80 p-4 md:backdrop-blur-md">
                  <div className="mb-2 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.22em] text-cyan-400">
                    <span>{t('mockup_label')}</span>
                    <span>LIVE</span>
                  </div>
                  <div className="h-2 w-2/3 rounded-full bg-white/20" />
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    <div className="h-8 rounded-sm bg-cyan-400/30" />
                    <div className="h-8 rounded-sm bg-white/10" />
                    <div className="h-8 rounded-sm bg-white/10" />
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="text-cyan-400 text-xs font-bold tracking-widest uppercase mb-3 font-mono">{project.category}</div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">{project.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">{project.description}</p>
                <p className="mb-6 border-l-2 border-cyan-400 pl-4 text-sm font-semibold text-white">{project.metric}</p>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map(tech => <span key={tech} className="px-2.5 py-1 text-[11px] font-medium text-slate-400 bg-white/5 rounded-md border border-white/5">{tech}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link href="/contacto" onClick={() => trackEvent('cta_click', { location: 'solutions' })} className="inline-flex items-center justify-center bg-cyan-500 px-8 py-4 font-bold text-slate-950 transition-colors hover:bg-cyan-400">
            {t('cta')}
          </Link>
        </div>
      </div>
    </section>
  );
}
