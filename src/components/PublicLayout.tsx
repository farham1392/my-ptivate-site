import { useState, type ReactNode } from 'react';
import { Menu, X } from 'lucide-react';
import type { ContactContent, HomeContent, Language, PublicRoute } from '../types';

interface PublicLayoutProps {
  lang: Language;
  route: PublicRoute;
  home: HomeContent;
  contact: ContactContent;
  onNavigate: (route: PublicRoute | 'admin-login') => void;
  onLanguageChange: (lang: Language) => void;
  children: ReactNode;
}

const NAV_ITEMS: { id: PublicRoute; fa: string; en: string }[] = [
  { id: 'home', fa: 'خانه', en: 'Home' },
  { id: 'about', fa: 'درباره من', en: 'About' },
  { id: 'resume', fa: 'رزومه', en: 'Resume' },
  { id: 'projects', fa: 'پروژه‌ها', en: 'Projects' },
  { id: 'contact', fa: 'تماس', en: 'Contact' },
];

export function PublicLayout({
  lang,
  route,
  home,
  contact,
  onNavigate,
  onLanguageChange,
  children,
}: PublicLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isFa = lang === 'fa';
  const brandName = isFa ? home.nameFa : home.nameEn;
  const roleLabel = isFa ? home.roleFa : home.roleEn;

  const handleNav = (target: PublicRoute | 'admin-login') => {
    setMobileMenuOpen(false);
    onNavigate(target);
  };

  return (
    <div className="min-h-screen flex flex-col bg-parchment text-ink">
      {/* Sticky Parchment Navigation (72px, 1px gold bottom rule) */}
      <header className="sticky top-0 z-30 bg-parchment/95 backdrop-blur-sm border-b border-gold no-print">
        <div className="max-w-page-max mx-auto px-margin-mobile md:px-margin-desktop h-xxl flex items-center justify-between gap-lg">
          {/* Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            className={`text-ink whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-ink ${
              isFa ? 'text-title-fa font-semibold' : 'text-title-en font-semibold'
            }`}
          >
            {brandName}
          </button>

          {/* Desktop Primary Nav */}
          <nav
            aria-label={isFa ? 'ناوبری اصلی' : 'Primary navigation'}
            className="hidden md:flex items-center gap-xl"
          >
            {NAV_ITEMS.map((item) => {
              const active = route === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-xs whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-ink ${
                    isFa ? 'text-label-fa font-medium' : 'text-label-en font-medium'
                  } ${active ? 'text-gold-ink' : 'text-ink hover:text-gold-ink'}`}
                >
                  <span>{isFa ? item.fa : item.en}</span>
                  {active && (
                    <span
                      className="block w-3 h-px bg-gold mt-xs mx-auto"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Language Switch + Mobile Toggle */}
          <div className="flex items-center gap-sm shrink-0">
            <div
              dir="ltr"
              className="inline-flex items-center h-8 text-label-en"
              role="group"
              aria-label={isFa ? 'تغییر زبان' : 'Language switch'}
            >
              <button
                type="button"
                aria-pressed={isFa}
                onClick={() => onLanguageChange('fa')}
                className={`min-w-[44px] h-8 px-sm rounded-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-ink ${
                  isFa
                    ? 'text-gold-ink font-semibold'
                    : 'text-ink-soft hover:text-ink font-medium'
                }`}
              >
                FA
              </button>
              <span className="w-px h-4 bg-line" aria-hidden="true" />
              <button
                type="button"
                aria-pressed={!isFa}
                onClick={() => onLanguageChange('en')}
                className={`min-w-[44px] h-8 px-sm rounded-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-ink ${
                  !isFa
                    ? 'text-gold-ink font-semibold'
                    : 'text-ink-soft hover:text-ink font-medium'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={isFa ? 'منو' : 'Toggle menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md text-ink hover:bg-parchment-deep cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-ink"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label={isFa ? 'ناوبری موبایل' : 'Mobile navigation'}
            className="md:hidden border-t border-line bg-surface px-margin-mobile py-md flex flex-col gap-xs"
          >
            {NAV_ITEMS.map((item) => {
              const active = route === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`min-h-[44px] px-sm text-start rounded-md transition-colors cursor-pointer ${
                    isFa ? 'text-body-fa' : 'text-body-en'
                  } ${
                    active
                      ? 'bg-parchment-deep text-gold-ink font-semibold'
                      : 'text-ink hover:bg-parchment'
                  }`}
                >
                  {isFa ? item.fa : item.en}
                </button>
              );
            })}
          </nav>
        )}
      </header>

      <main id="top" className="flex-1">
        {children}
      </main>

      {/* Full-Bleed Ink Footer */}
      <footer className="bg-ink text-on-ink border-t border-gold py-xl no-print">
        <div className="max-w-page-max mx-auto px-margin-mobile md:px-margin-desktop flex flex-col gap-lg">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-xl">
            <div className="flex flex-col gap-xs">
              <p className={isFa ? 'text-title-fa text-on-ink' : 'text-title-en text-on-ink'}>
                {brandName}
              </p>
              <p
                className={
                  isFa
                    ? 'text-body-fa text-muted-on-ink'
                    : 'text-body-en text-muted-on-ink'
                }
              >
                {roleLabel}
              </p>
              <a
                href={`mailto:${contact.email}`}
                dir="ltr"
                className="text-meta-latin text-gold-soft underline underline-offset-[3px] hover:text-on-ink w-fit pt-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-soft"
              >
                {contact.email}
              </a>
            </div>

            <div className="flex flex-col md:items-end gap-md">
              <nav
                aria-label={isFa ? 'ناوبری فوتر' : 'Footer navigation'}
                className="flex flex-wrap items-center gap-lg"
              >
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className={`whitespace-nowrap shrink-0 cursor-pointer text-muted-on-ink hover:text-on-ink transition-colors duration-150 ${
                      isFa ? 'text-label-fa' : 'text-label-en'
                    }`}
                  >
                    {isFa ? item.fa : item.en}
                  </button>
                ))}
              </nav>
              <button
                type="button"
                onClick={() => handleNav('admin-login')}
                className={`text-muted-on-ink/75 hover:text-gold-soft underline underline-offset-[3px] cursor-pointer transition-colors ${
                  isFa ? 'text-label-fa' : 'text-label-en'
                }`}
              >
                {isFa ? 'مدیریت سایت' : 'Admin'}
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
