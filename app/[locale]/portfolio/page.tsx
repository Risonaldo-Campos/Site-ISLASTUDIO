import PortfolioGrid from '@/components/ui/PortfolioGrid';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { localizedAlternates } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'PortfolioPage' });
  return {
    title: t('meta_title'),
    description: t('meta_description'),
    alternates: localizedAlternates(locale, 'portfolio')
  };
}

export default async function PortfolioPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('PortfolioPage');

  return (
    <div className="pt-32 min-h-screen bg-slate-950">
      <div className="container mx-auto px-6">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-10 text-center">
          {t.rich('title', {
            highlight: (chunks) => <span className="text-cyan-400">{chunks}</span>
          })}
        </h1>
        <PortfolioGrid />
      </div>
    </div>
  );
}
