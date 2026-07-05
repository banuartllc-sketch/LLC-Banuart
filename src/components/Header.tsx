import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import Logo from './Logo';

interface HeaderProps {
  onContactClick: () => void;
  onAdminClick: () => void;
  adminCount: number;
  language: 'en' | 'ru';
  setLanguage: (lang: 'en' | 'ru') => void;
}

export default function Header({ onContactClick, onAdminClick, adminCount, language, setLanguage }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = language === 'en' ? [
    { label: 'About Us', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Coverage', href: '#coverage' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'FAQ', href: '#faq' },
  ] : [
    { label: 'О компании', href: '#about' },
    { label: 'Услуги', href: '#services' },
    { label: 'Портфолио', href: '#portfolio' },
    { label: 'Зоны работы', href: '#coverage' },
    { label: 'Отзывы', href: '#testimonials' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <header
      id="site-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-[#F5F2ED]/95 backdrop-blur-md shadow-xs border-b border-[#1A1A1A]/10 py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className="flex items-center gap-3 group focus:outline-none"
          id="logo-link"
        >
          <Logo className="w-10 h-10 text-[#123E6B] transition-transform duration-500 group-hover:scale-105" />
          <div className="flex flex-col">
            <span className="font-sans-display text-base font-black tracking-[0.1em] text-[#1A1A1A] leading-none uppercase">
              BaNuArt
            </span>
            <span className="font-sans text-[8px] tracking-[0.15em] text-[#1A1A1A]/60 uppercase leading-normal mt-0.5 font-bold">
              Structural & Foundation
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8" id="desktop-nav">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[11px] font-sans-display font-bold uppercase tracking-[0.15em] text-[#1A1A1A]/70 hover:text-[#1A1A1A] transition-colors duration-200 relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#1A1A1A] hover:after:w-full after:transition-all after:duration-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center gap-4" id="header-actions">
          {/* Language Switcher */}
          <div className="flex items-center gap-1 bg-[#1A1A1A]/5 border border-[#1A1A1A]/10 p-0.5 rounded-none text-[9px] font-sans-display font-bold">
            <button
              onClick={() => setLanguage('en')}
              className={`px-2 py-1 transition-colors rounded-none ${
                language === 'en'
                  ? 'bg-[#1A1A1A] text-[#F5F2ED]'
                  : 'text-[#1A1A1A]/60 hover:text-[#1A1A1A]'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLanguage('ru')}
              className={`px-2 py-1 transition-colors rounded-none ${
                language === 'ru'
                  ? 'bg-[#1A1A1A] text-[#F5F2ED]'
                  : 'text-[#1A1A1A]/60 hover:text-[#1A1A1A]'
              }`}
            >
              RU
            </button>
          </div>

          {adminCount > 0 && (
            <button
              onClick={onAdminClick}
              className="relative px-3 py-2 text-[10px] font-sans-display font-bold uppercase tracking-wider text-[#1A1A1A]/80 bg-[#1A1A1A]/5 border border-[#1A1A1A]/10 hover:bg-[#1A1A1A]/10 rounded-none transition-colors"
              title={language === 'en' ? 'Customer Inquiries' : 'Заявки клиентов'}
            >
              {language === 'en' ? 'Inquiries' : 'Заявки'} ({adminCount})
              <span className="absolute -top-1 -right-1 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
              </span>
            </button>
          )}
          <button
            onClick={onContactClick}
            className="flex items-center gap-2 px-5 py-3 bg-[#1A1A1A] hover:bg-[#5A5A40] text-[#F5F2ED] rounded-none text-[10px] font-sans-display font-bold tracking-[0.2em] uppercase transition-all duration-300 transform active:scale-98"
            id="header-cta"
          >
            {language === 'en' ? 'Get a Quote' : 'Связаться'}
            <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-3 md:hidden">
          {/* Mobile Language Switcher */}
          <div className="flex items-center gap-0.5 bg-[#1A1A1A]/5 border border-[#1A1A1A]/10 p-0.5 text-[9px] font-sans-display font-bold">
            <button
              onClick={() => setLanguage('en')}
              className={`px-1.5 py-0.5 ${
                language === 'en'
                  ? 'bg-[#1A1A1A] text-[#F5F2ED]'
                  : 'text-[#1A1A1A]/60'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLanguage('ru')}
              className={`px-1.5 py-0.5 ${
                language === 'ru'
                  ? 'bg-[#1A1A1A] text-[#F5F2ED]'
                  : 'text-[#1A1A1A]/60'
              }`}
            >
              RU
            </button>
          </div>

          {adminCount > 0 && (
            <button
              onClick={onAdminClick}
              className="relative px-2.5 py-1 text-[10px] font-sans-display font-bold uppercase tracking-wider text-[#1A1A1A] bg-[#1A1A1A]/10 rounded-none"
            >
              {language === 'en' ? 'Inbox' : 'Заявки'} ({adminCount})
            </button>
          )}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-1.5 text-[#1A1A1A] hover:text-[#5A5A40] focus:outline-none"
            aria-label="Toggle Menu"
            id="mobile-menu-toggle"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 top-[73px] bg-[#F5F2ED] z-40 flex flex-col px-8 py-12 md:hidden animate-fade-in border-t border-[#1A1A1A]/10"
          id="mobile-nav-menu"
        >
          <div className="flex flex-col gap-6 text-center">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-2xl font-display italic text-[#1A1A1A] hover:text-[#5A5A40] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="h-[1px] bg-[#1A1A1A]/10 my-4" />
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onContactClick();
              }}
              className="w-full flex items-center justify-center gap-2 py-4 bg-[#1A1A1A] text-white text-[11px] font-sans-display font-bold tracking-[0.2em] uppercase rounded-none"
            >
              {language === 'en' ? 'Get a Free Estimate' : 'Обсудить проект'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
