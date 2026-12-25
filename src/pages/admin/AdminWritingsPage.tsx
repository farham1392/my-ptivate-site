import { useState } from 'react';
import { AdminLayout } from '../../components/AdminLayout';
import { seedInitialContentToFirestore } from '../../lib/dataService';
import type { AdminRoute } from '../../types';

interface AdminWritingsPageProps {
  unreadCount: number;
  hasPersistedContent: boolean;
  onNavigate: (route: AdminRoute | 'home') => void;
  onSignOut: () => void;
  onRefreshSiteData: () => Promise<void>;
}

const PAGES: { route: AdminRoute; title: string; subtitle: string }[] = [
  { route: 'admin-edit-home', title: 'خانه / Home', subtitle: 'فارسی و انگلیسی' },
  { route: 'admin-edit-about', title: 'درباره من / About', subtitle: 'فارسی و انگلیسی' },
  { route: 'admin-edit-resume', title: 'رزومه / Resume', subtitle: 'فارسی و انگلیسی' },
  { route: 'admin-edit-projects', title: 'پروژه‌ها / Projects', subtitle: 'فارسی و انگلیسی' },
  { route: 'admin-edit-contact', title: 'تماس / Contact', subtitle: 'فارسی و انگلیسی' },
];

export function AdminWritingsPage({
  unreadCount,
  hasPersistedContent,
  onNavigate,
  onSignOut,
  onRefreshSiteData,
}: AdminWritingsPageProps) {
  const [seeding, setSeeding] = useState(false);
  const [seedMessage, setSeedMessage] = useState('');

  const handleSeed = async () => {
    setSeeding(true);
    setSeedMessage('');
    try {
      await seedInitialContentToFirestore();
      await onRefreshSiteData();
      setSeedMessage('محتوای اولیه با موفقیت در پایگاه‌داده ذخیره شد.');
    } catch {
      setSeedMessage('ذخیره‌سازی اولیه انجام نشد. لطفاً دسترسی خود را بررسی کنید.');
    } finally {
      setSeeding(false);
    }
  };

  return (
    <AdminLayout
      title="نوشته‌ها"
      activeNav="writings"
      unreadCount={unreadCount}
      onNavigate={onNavigate}
      onSignOut={onSignOut}
    >
      {!hasPersistedContent && (
        <div className="bg-surface border border-gold rounded-lg p-lg flex flex-col sm:flex-row sm:items-center justify-between gap-md">
          <div className="flex flex-col gap-xs">
            <h2 className="text-body-fa font-semibold text-ink">
              راه‌اندازی اولیه محتوا
            </h2>
            <p className="text-label-fa text-ink-soft">
              هنوز اطلاعاتی در پایگاه‌داده ثبت نشده است. با یک کلیک می‌توانید محتوای پیش‌فرض را ذخیره کنید.
            </p>
          </div>
          <button
            type="button"
            disabled={seeding}
            onClick={handleSeed}
            className="h-11 px-lg rounded-md bg-gold text-ink text-label-fa font-medium hover:bg-gold-soft disabled:opacity-60 cursor-pointer shrink-0"
          >
            {seeding ? 'در حال ثبت...' : 'ثبت محتوای پیش‌فرض'}
          </button>
        </div>
      )}

      {seedMessage && (
        <p role="status" className="text-label-fa text-gold-ink">
          {seedMessage}
        </p>
      )}

      <div className="flex flex-col gap-md">
        {PAGES.map((page) => (
          <article
            key={page.route}
            className="bg-surface border border-line rounded-lg p-lg flex items-center justify-between gap-md hover:border-gold transition-colors"
          >
            <div className="flex flex-col gap-xs">
              <h2 className="text-title-fa text-ink">{page.title}</h2>
              <p className="text-label-fa text-ink-soft">{page.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate(page.route)}
              className="text-gold-ink text-label-fa font-medium underline underline-offset-[3px] hover:text-ink cursor-pointer"
            >
              ویرایش
            </button>
          </article>
        ))}
      </div>
    </AdminLayout>
  );
}
