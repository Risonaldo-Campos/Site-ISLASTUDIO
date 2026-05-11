'use client';
import { useState, useTransition } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { contactFormSchema, type ContactFormData } from '@/lib/validations';
import { trackEvent } from '@/lib/analytics';

type ContactFormState = Omit<ContactFormData, 'projectType' | 'privacyAccepted'> & {
  projectType: ContactFormData['projectType'] | '';
  privacyAccepted: boolean;
  website: string;
};

export default function ContactForm() {
  const t = useTranslations('Contact');
  const locale = useLocale();
  const [isPending, startTransition] = useTransition();
  const [formData, setFormData] = useState<ContactFormState>({ nome: '', email: '', whatsapp: '', projectType: '', mensagem: '', privacyAccepted: false, website: '' });
  const [errors, setErrors] = useState<Partial<ContactFormData>>({});
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [submitError, setSubmitError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value }));
    if (errors[name as keyof ContactFormData]) setErrors(prev => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('idle');
    setSubmitError('');
    startTransition(async () => {
      try {
        const validated = contactFormSchema.parse(formData);
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...validated, website: formData.website })
        });
        if (!res.ok) {
          const data = await res.json().catch(() => null);
          throw new Error(data?.error || 'Falha ao enviar mensagem');
        }
        setStatus('success');
        trackEvent('lead_submit', { project_type: validated.projectType });
        setFormData({ nome: '', email: '', whatsapp: '', projectType: '', mensagem: '', privacyAccepted: false, website: '' });
      } catch (err: any) {
        setStatus('error');
        if (err.name === 'ZodError') {
          const fieldErrors: any = {};
          err.errors.forEach((e: any) => { if (e.path[0]) fieldErrors[e.path[0]] = e.message; });
          setErrors(fieldErrors);
        } else {
          setSubmitError(err.message || t('error'));
        }
      }
    });
  };

  return (
    <section id="contacto" className="py-20 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
              {t.rich('title', {
                highlight: (chunks) => <span className="text-cyan-400">{chunks}</span>
              })}
            </h2>
            <p className="text-slate-400 text-lg mb-8">{t('subtitle')}</p>
            <div className="space-y-6">
              <a href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP || '351963318269'}?text=${encodeURIComponent(t('whatsapp_message'))}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-5 p-5 bg-white/5 border border-white/10 hover:border-green-500/30 rounded-2xl transition-all group shadow-sm hover:shadow-md">
                <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center group-hover:bg-green-500/20 transition-colors">
                  <svg className="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                </div>
                <div><p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-0.5">{t('whatsapp')}</p><p className="text-white font-semibold">{t('whatsapp_cta')}</p></div>
              </a>
              <a href="mailto:hello@islastudio.pt" className="flex items-center gap-5 p-5 bg-slate-50 border border-slate-100 hover:border-cyan-500/30 rounded-2xl transition-all group shadow-sm hover:shadow-md">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors">
                  <svg className="w-6 h-6 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                </div>
                <div><p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-0.5">{t('email')}</p><p className="text-slate-900 font-semibold">hello@islastudio.pt</p></div>
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 bg-slate-50 p-6 md:p-8 rounded-3xl border border-slate-100 shadow-sm" noValidate>
            <div className="hidden" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={formData.website}
                onChange={handleChange}
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="nome" className="block text-sm font-semibold text-slate-700 mb-2">{t('name')} *</label>
                <input type="text" id="nome" name="nome" value={formData.nome} onChange={handleChange} className={`w-full px-4 py-3 bg-white border ${errors.nome ? 'border-red-500' : 'border-slate-200'} focus:border-cyan-500 text-slate-900 rounded-xl outline-none transition-all shadow-sm`} placeholder={t('placeholder_name')} required />
                {errors.nome && <p className="mt-1 text-xs text-red-500">{errors.nome}</p>}
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-2">{t('email_label')} *</label>
                <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} className={`w-full px-4 py-3 bg-white border ${errors.email ? 'border-red-500' : 'border-slate-200'} focus:border-cyan-500 text-slate-900 rounded-xl outline-none transition-all shadow-sm`} placeholder={t('placeholder_email')} required />
                {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
              </div>
            </div>
            <div>
              <label htmlFor="whatsapp" className="block text-sm font-semibold text-slate-700 mb-2">{t('whatsapp_label')} *</label>
              <input type="tel" id="whatsapp" name="whatsapp" value={formData.whatsapp} onChange={handleChange} className={`w-full px-4 py-3 bg-white border ${errors.whatsapp ? 'border-red-500' : 'border-slate-200'} focus:border-cyan-500 text-slate-900 rounded-xl outline-none transition-all shadow-sm`} placeholder={t('placeholder_phone')} required />
              {errors.whatsapp && <p className="mt-1 text-xs text-red-500">{errors.whatsapp}</p>}
            </div>
            <div>
              <label htmlFor="projectType" className="block text-sm font-semibold text-slate-700 mb-2">{t('project_type')} *</label>
              <select id="projectType" name="projectType" value={formData.projectType} onChange={handleChange} className={`w-full px-4 py-3 bg-white border ${errors.projectType ? 'border-red-500' : 'border-slate-200'} focus:border-cyan-500 text-slate-900 rounded-xl outline-none transition-all shadow-sm`} required>
                <option value="">{t('project_type_placeholder')}</option>
                <option value="site-empresarial">{t('project_company')}</option>
                <option value="loja-online">{t('project_store')}</option>
                <option value="site-restaurante">{t('project_restaurant')}</option>
                <option value="sistema-medida">{t('project_system')}</option>
                <option value="ainda-nao-sei">{t('project_unsure')}</option>
              </select>
              {errors.projectType && <p className="mt-1 text-xs text-red-500">{errors.projectType}</p>}
            </div>
            <div>
              <label htmlFor="mensagem" className="block text-sm font-semibold text-slate-700 mb-2">{t('message')} *</label>
              <textarea id="mensagem" name="mensagem" value={formData.mensagem} onChange={handleChange} rows={4} className={`w-full px-4 py-3 bg-white border ${errors.mensagem ? 'border-red-500' : 'border-slate-200'} focus:border-cyan-500 text-slate-900 rounded-xl outline-none transition-all shadow-sm resize-none`} placeholder={t('placeholder_message')} required />
              {errors.mensagem && <p className="mt-1 text-xs text-red-500">{errors.mensagem}</p>}
            </div>
            <div>
              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" name="privacyAccepted" checked={formData.privacyAccepted} onChange={handleChange} className="mt-1 w-4 h-4 border border-slate-300 rounded bg-white text-cyan-600 focus:ring-cyan-500" required />
                <span className="text-xs text-slate-500 leading-relaxed">
                  {t.rich('privacy', {
                    link: (chunks) => (
                      <a href={`/${locale}/privacidade`} className="text-cyan-600 hover:underline font-medium" target="_blank" rel="noopener noreferrer">
                        {chunks}
                      </a>
                    )
                  })}
                </span>
              </label>
              {errors.privacyAccepted && <p className="mt-1 text-xs text-red-500">{errors.privacyAccepted}</p>}
            </div>
            <button type="submit" disabled={isPending} className="w-full px-8 py-4 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 text-white font-bold rounded-xl transition-all duration-300 shadow-lg shadow-slate-200 disabled:cursor-not-allowed">
              {isPending ? t('submitting') : t('submit')}
            </button>
            {status === 'success' && <div className="p-4 bg-green-50 border border-green-100 rounded-xl text-green-700 text-sm font-medium">{t('success')}</div>}
            {status === 'error' && <div className="p-4 bg-red-50 border border-red-100 rounded-xl text-red-700 text-sm font-medium">{submitError || t('error')}</div>}
          </form>
        </div>
      </div>
    </section>
  );
}
