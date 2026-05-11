import ContactForm from '@/components/ui/ContactForm';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { localizedAlternates } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'ContactPage' });
  return {
    title: t('meta_title'),
    description: t('meta_description'),
    alternates: localizedAlternates(locale, 'contacto')
  };
}

export default async function ContactoPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('ContactPage');

  return (
    <div className="pt-32 min-h-screen bg-slate-950">
      <div className="container mx-auto px-6">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-10 text-center">
          {t.rich('title', {
            highlight: (chunks) => <span className="text-cyan-400">{chunks}</span>
          })}
        </h1>
        <div className="max-w-4xl mx-auto">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
