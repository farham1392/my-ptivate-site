import type { ReactNode } from 'react';
import type { AdminRoute } from '../types';

interface AdminLayoutProps {
  title: string;
  activeNav: 'writings' | 'messages';
  unreadCount: number;
  headerAction?: ReactNode;
  onNavigate: (route: AdminRoute | 'home') => void;
  onSignOut: () => void;
  children: ReactNode;
}

export function AdminLayout({
  title,
  activeNav,
  unreadCount,
  headerAction,
  onNavigate,
  onSignOut,
  children,
}: AdminLayoutProps) {
  return (
    <div dir="rtl" lang="fa" className="min-h-screen flex flex-col bg-parchment text-ink font-fa">
      {/* 64px Parchment Top Bar */}
      <header className="sticky top-0 z-20 h-16 bg-parchment border-b border-line px-lg flex items-center justify-between gap-md">
        <h1 className="text-title-fa text-ink truncate">{title}</h1>
        {headerAction && <div className="shrink-0">{headerAction}</div>}
      </header>

      <div className="flex-1 flex flex-col md:flex-row">
        {/* 240px Parchment-Deep Rail */}
        <aside className="w-full md:w-[240px] shrink-0 bg-parchment-deep border-b md:border-b-0 md:border-e border-line flex flex-col justify-between py-md md:py-lg">
          <nav aria-label="ناوبری مدیریت" className="flex md:flex-col gap-xs overflow-x-auto px-sm md:px-0">
            <button
              type="button"
              onClick={() => onNavigate('admin-writings')}
              aria-current={activeNav === 'writings' ? 'page' : undefined}
              className={`min-h-[48px] px-lg flex items-center whitespace-nowrap cursor-pointer transition-colors ${
                activeNav === 'writings'
                  ? 'border-s-2 border-gold text-ink font-semibold'
                  : 'border-s-2 border-transparent text-ink-soft hover:text-ink font-medium'
              } text-body-fa`}
            >
              نوشته‌ها
            </button>

            <button
              type="button"
              onClick={() => onNavigate('admin-messages')}
              aria-current={activeNav === 'messages' ? 'page' : undefined}
              className={`min-h-[48px] px-lg flex items-center justify-between gap-md whitespace-nowrap cursor-pointer transition-colors ${
                activeNav === 'messages'
                  ? 'border-s-2 border-gold text-ink font-semibold'
                  : 'border-s-2 border-transparent text-ink-soft hover:text-ink font-medium'
              } text-body-fa`}
            >
              <span>پیام‌ها</span>
              <span
                className="inline-flex items-center justify-center min-w-6 h-6 px-1.5 bg-ink text-parchment text-meta-latin tabular-nums rounded-none"
                dir="ltr"
              >
                {unreadCount}
              </span>
            </button>
          </nav>

          <div className="hidden md:flex flex-col gap-xs px-lg pt-lg border-t border-line">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="min-h-[44px] inline-flex items-center text-ink-soft hover:text-ink text-body-fa cursor-pointer"
            >
              مشاهده سایت
            </button>
            <button
              type="button"
              onClick={onSignOut}
              className="min-h-[44px] inline-flex items-center text-ink-soft hover:text-error text-body-fa cursor-pointer"
            >
              خروج
            </button>
          </div>
        </aside>

        <main className="flex-1 p-md md:p-xl overflow-x-hidden">
          <div className="max-w-[880px] flex flex-col gap-lg">{children}</div>
        </main>
      </div>
    </div>
  );
}
