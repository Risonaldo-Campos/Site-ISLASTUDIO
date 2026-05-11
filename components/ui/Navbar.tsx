'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Link, usePathname } from '@/navigation';
import { useTranslations, useLocale } from 'next-intl';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = useTranslations('Navbar');
  const locale = useLocale();
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t('portfolio'), href: '/#portfolio' },
    { name: t('difference'), href: '/#diferencial' },
    { name: t('companies'), href: '/sites-empresariais' },
    { name: t('stores'), href: '/lojas-online' },
    { name: t('restaurants'), href: '/sites-para-restaurantes' },
    { name: t('pricing'), href: '/#pacotes' },
    { name: t('contact'), href: '/contacto' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'py-4 bg-slate-950/95 md:bg-slate-950/80 md:backdrop-blur-md border-b border-white/5 shadow-2xl' : 'py-6 bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link href="/" className="relative h-12 w-40 shrink-0 transition-transform hover:scale-105 active:scale-95 group sm:h-14 sm:w-44">
          <div className="relative w-full h-full" style={{ clipPath: 'inset(0 50% 0 0)' }}>
            <Image 
              src="/logo.png" 
              alt="ISLA Studio" 
              fill 
              sizes="(max-width: 640px) 160px, 176px"
              className="object-contain" 
              priority 
            />
          </div>
          {/* Layer 2: Gold Text */}
          <div className="absolute inset-0 w-full h-full" style={{ 
            clipPath: 'inset(0 0 0 45%)',
            filter: 'brightness(0) saturate(100%) invert(75%) sepia(50%) saturate(600%) hue-rotate(5deg) brightness(105%) contrast(105%)'
          }}>
            <Image 
              src="/logo.png" 
              alt="" 
              fill 
              sizes="(max-width: 640px) 160px, 176px"
              className="object-contain" 
              priority 
            />
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6">
          <div className="flex items-center gap-6 lg:gap-8">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href} className="text-sm font-semibold text-slate-300 hover:text-cyan-400 transition-colors">
                {link.name}
              </Link>
            ))}
          </div>

          <div className="h-6 w-[1px] bg-white/10 mx-2" />

          {/* Language Switcher */}
          <div className="flex items-center gap-3 text-xs font-bold font-mono">
            <Link href={pathname} locale="pt" className={`transition-colors ${locale === 'pt' ? 'text-cyan-400' : 'text-slate-500 hover:text-white'}`}>PT</Link>
            <span className="text-slate-800">|</span>
            <Link href={pathname} locale="en" className={`transition-colors ${locale === 'en' ? 'text-cyan-400' : 'text-slate-500 hover:text-white'}`}>EN</Link>
          </div>

          <Link href="/contacto" className="px-6 py-2.5 bg-white text-slate-950 text-sm font-bold rounded-full hover:bg-cyan-400 transition-all shadow-lg shadow-cyan-500/20">
            {t('cta')}
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 md:hidden">
          {/* Language Switcher Mobile */}
          <div className="flex items-center gap-2 text-[10px] font-bold font-mono bg-white/5 px-3 py-1 rounded-full">
            <Link href={pathname} locale="pt" className={locale === 'pt' ? 'text-cyan-400' : 'text-slate-500'}>PT</Link>
            <Link href={pathname} locale="en" className={locale === 'en' ? 'text-cyan-400' : 'text-slate-500'}>EN</Link>
          </div>
          <button className="text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-slate-900 border-b border-white/5 shadow-2xl p-6 md:hidden">
          <div className="flex flex-col gap-6 text-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-lg font-bold text-white hover:text-cyan-400 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/contacto"
              className="w-full py-4 bg-white text-slate-950 text-center font-bold rounded-2xl shadow-lg"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t('cta')}
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
