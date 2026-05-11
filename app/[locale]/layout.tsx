import type { Metadata } from 'next';
import '../globals.css';
import CookieConsent from '@/components/ui/CookieConsent';
import Navbar from '@/components/ui/Navbar';
import Footer from '@/components/ui/Footer';
import FloatingWhatsApp from '@/components/ui/FloatingWhatsApp';
import SmoothScroll from '@/components/ui/SmoothScroll';
import CustomCursor from '@/components/ui/CustomCursor';
import GoogleAnalytics from '@/components/security/GoogleAnalytics';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { localizedAlternates, siteUrl } from '@/lib/seo';

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'pt' }];
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'ISLA Studio | Sites, lojas online e sistemas para negócios',
  description: 'Websites profissionais, lojas online e sistemas personalizados para restaurantes, lojas e empresas em Portugal.',
  keywords: ['criação de sites', 'lojas online', 'restaurantes', 'sistemas de gestão', 'websites portugal', 'next.js'],
  authors: [{ name: 'ISLA Studio' }],
  alternates: localizedAlternates('pt'),
  openGraph: {
    title: 'ISLA Studio | Sites, lojas online e sistemas para negócios',
    description: 'Criamos sites, lojas online e sistemas personalizados para negócios que querem vender e organizar melhor.',
    url: 'https://islastudio.pt',
    siteName: 'ISLA Studio',
    locale: 'pt_PT',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ISLA Studio | Sites, lojas online e sistemas para negócios',
    description: 'Websites profissionais, lojas online e sistemas personalizados para restaurantes, lojas e empresas em Portugal.'
  },
  robots: 'index, follow',
};

export default async function RootLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <div className="relative">
      <GoogleAnalytics />
      <NextIntlClientProvider messages={messages}>
        <CustomCursor />
        {/* Technical Engineering Grid */}
        <div className="fixed inset-0 tech-grid pointer-events-none z-0 hidden opacity-20 md:block" />
        
        {/* Scanning Line Effect */}
        <div className="fixed top-0 left-0 hidden w-full h-[2px] bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent pointer-events-none z-[100] animate-scan md:block" />

        {/* Organic Animated Glows */}
        <div className="fixed inset-0 pointer-events-none z-[-1] hidden overflow-hidden md:block">
          <div className="absolute top-[-10%] left-[-10%] w-[45%] h-[45%] bg-blue-600/20 blur-[120px] animate-flame rounded-full" />
          <div className="absolute top-[-10%] right-[-10%] w-[55%] h-[55%] bg-cyan-500/15 blur-[150px] animate-flame [animation-delay:2s] rounded-full" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[65%] h-[65%] bg-blue-500/20 blur-[180px] animate-flame [animation-delay:4s] rounded-full" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[45%] h-[45%] bg-blue-800/20 blur-[120px] animate-flame [animation-delay:1s] rounded-full" />
        </div>
        
        <Navbar />
        <SmoothScroll>
          {children}
          <Footer />
        </SmoothScroll>
        <FloatingWhatsApp />
        <CookieConsent />
      </NextIntlClientProvider>
    </div>
  );
}
