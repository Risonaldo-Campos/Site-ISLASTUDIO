import Hero from '@/components/ui/Hero';
import Guarantees from '@/components/ui/Guarantees';
import Audience from '@/components/ui/Audience';
import CompetitiveAdvantages from '@/components/ui/CompetitiveAdvantages';
import LaunchPlaybook from '@/components/ui/LaunchPlaybook';
import Services from '@/components/ui/Services';
import PortfolioGrid from '@/components/ui/PortfolioGrid';
import Process from '@/components/ui/Process';
import Pricing from '@/components/ui/Pricing';
import FAQ from '@/components/ui/FAQ';
import SocialProof from '@/components/ui/SocialProof';
import ConversionCTA from '@/components/ui/ConversionCTA';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { localizedAlternates } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'HomePage' });
  return {
    title: t('meta_title'),
    description: t('meta_description'),
    alternates: localizedAlternates(locale)
  };
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main className="bg-slate-950 text-white">
      <Hero />
      <Guarantees />
      <Audience />
      <CompetitiveAdvantages />
      <LaunchPlaybook />
      <Services />
      <ConversionCTA />
      <PortfolioGrid />
      <Pricing />
      <Process />
      <FAQ />
      <SocialProof />
      <ConversionCTA variant="final" />
    </main>
  );
}
