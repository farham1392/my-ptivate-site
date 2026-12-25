import { useState } from 'react';
import { AdminLayout } from '../../components/AdminLayout';
import { saveHomeContent } from '../../lib/dataService';
import { FIELD_LIMITS, type AdminRoute, type HomeContent } from '../../types';

interface AdminEditHomePageProps {
  initialData: HomeContent;
  unreadCount: number;
  onNavigate: (route: AdminRoute | 'home') => void;
  onSignOut: () => void;
  onSaved: () => Promise<void>;
}

export function AdminEditHomePage({
  initialData,
  unreadCount,
  onNavigate,
  onSignOut,
  onSaved,
}: AdminEditHomePageProps) {
  const [form, setForm] = useState<HomeContent>(() => ({
    ...initialData,
    focusItems: initialData.focusItems.map((f) => ({ ...f })),
  }));
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  const handleSave = async () => {
    setSaving(true);
    setStatus('');
    setError('');
    try {
      await saveHomeContent(form);
      await onSaved();
      setStatus('ذخیره شد.');
    } catch {
      setError('ذخیره تغییرات انجام نشد.');
    } finally {
      setSaving(false);
    }
  };

  const updateFocus = (
    idx: number,
    key: 'titleFa' | 'titleEn' | 'summaryFa' | 'summaryEn',
    value: string
  ) => {
    setForm((prev) => ({
      ...prev,
      focusItems: prev.focusItems.map((item, i) =>
        i === idx ? { ...item, [key]: value } : item
      ),
    }));
  };

  return (
    <AdminLayout
      title="ویرایش خانه"
      activeNav="writings"
      unreadCount={unreadCount}
      onNavigate={onNavigate}
      onSignOut={onSignOut}
      headerAction={
        <button
          type="button"
          disabled={saving}
          onClick={handleSave}
          className="inline-flex items-center justify-center h-11 px-lg rounded-md bg-gold text-ink text-label-fa font-medium hover:bg-gold-soft disabled:opacity-60 cursor-pointer transition-colors"
        >
          {saving ? 'در حال ذخیره...' : 'ذخیره'}
        </button>
      }
    >
      {status && (
        <p role="status" className="text-label-fa text-gold-ink font-medium">
          {status}
        </p>
      )}
      {error && (
        <p role="alert" className="text-label-fa text-error">
          {error}
        </p>
      )}

      {/* Name */}
      <div className="bg-surface border border-line rounded-lg p-lg flex flex-col gap-sm">
        <span className="text-label-fa font-medium text-ink-soft">نام</span>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
          <label className="flex flex-col gap-xs">
            <span className="text-label-fa text-ink-soft">فارسی</span>
            <input
              type="text"
              maxLength={FIELD_LIMITS.NAME}
              value={form.nameFa}
              onChange={(e) => setForm({ ...form, nameFa: e.target.value })}
              className="h-12 px-md rounded-md bg-surface border border-line text-ink text-body-fa focus:border-gold-ink focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-xs" dir="ltr">
            <span className="text-label-en text-ink-soft">English</span>
            <input
              type="text"
              maxLength={FIELD_LIMITS.NAME}
              value={form.nameEn}
              onChange={(e) => setForm({ ...form, nameEn: e.target.value })}
              className="h-12 px-md rounded-md bg-surface border border-line text-ink text-body-en focus:border-gold-ink focus:outline-none"
            />
          </label>
        </div>
      </div>

      {/* Role */}
      <div className="bg-surface border border-line rounded-lg p-lg flex flex-col gap-sm">
        <span className="text-label-fa font-medium text-ink-soft">نقش</span>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
          <label className="flex flex-col gap-xs">
            <span className="text-label-fa text-ink-soft">فارسی</span>
            <input
              type="text"
              maxLength={FIELD_LIMITS.ROLE}
              value={form.roleFa}
              onChange={(e) => setForm({ ...form, roleFa: e.target.value })}
              className="h-12 px-md rounded-md bg-surface border border-line text-ink text-body-fa focus:border-gold-ink focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-xs" dir="ltr">
            <span className="text-label-en text-ink-soft">English</span>
            <input
              type="text"
              maxLength={FIELD_LIMITS.ROLE}
              value={form.roleEn}
              onChange={(e) => setForm({ ...form, roleEn: e.target.value })}
              className="h-12 px-md rounded-md bg-surface border border-line text-ink text-body-en focus:border-gold-ink focus:outline-none"
            />
          </label>
        </div>
      </div>

      {/* Intro */}
      <div className="bg-surface border border-line rounded-lg p-lg flex flex-col gap-sm">
        <span className="text-label-fa font-medium text-ink-soft">جمله معرفی</span>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
          <label className="flex flex-col gap-xs">
            <span className="text-label-fa text-ink-soft">فارسی</span>
            <textarea
              maxLength={FIELD_LIMITS.INTRO}
              value={form.introFa}
              onChange={(e) => setForm({ ...form, introFa: e.target.value })}
              className="min-h-[120px] p-md rounded-md bg-surface border border-line text-ink text-body-fa focus:border-gold-ink focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-xs" dir="ltr">
            <span className="text-label-en text-ink-soft">English</span>
            <textarea
              maxLength={FIELD_LIMITS.INTRO}
              value={form.introEn}
              onChange={(e) => setForm({ ...form, introEn: e.target.value })}
              className="min-h-[120px] p-md rounded-md bg-surface border border-line text-ink text-body-en focus:border-gold-ink focus:outline-none"
            />
          </label>
        </div>
      </div>

      {/* CTA Labels */}
      <div className="bg-surface border border-line rounded-lg p-lg flex flex-col gap-md">
        <span className="text-label-fa font-medium text-ink-soft">متن دکمه رزومه</span>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
          <label className="flex flex-col gap-xs">
            <span className="text-label-fa text-ink-soft">فارسی</span>
            <input
              type="text"
              maxLength={FIELD_LIMITS.SHORT_LABEL}
              value={form.resumeCtaFa}
              onChange={(e) => setForm({ ...form, resumeCtaFa: e.target.value })}
              className="h-12 px-md rounded-md bg-surface border border-line text-ink text-body-fa focus:border-gold-ink focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-xs" dir="ltr">
            <span className="text-label-en text-ink-soft">English</span>
            <input
              type="text"
              maxLength={FIELD_LIMITS.SHORT_LABEL}
              value={form.resumeCtaEn}
              onChange={(e) => setForm({ ...form, resumeCtaEn: e.target.value })}
              className="h-12 px-md rounded-md bg-surface border border-line text-ink text-body-en focus:border-gold-ink focus:outline-none"
            />
          </label>
        </div>

        <span className="text-label-fa font-medium text-ink-soft pt-xs">متن دکمه پروژه‌ها</span>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
          <label className="flex flex-col gap-xs">
            <span className="text-label-fa text-ink-soft">فارسی</span>
            <input
              type="text"
              maxLength={FIELD_LIMITS.SHORT_LABEL}
              value={form.projectsCtaFa}
              onChange={(e) => setForm({ ...form, projectsCtaFa: e.target.value })}
              className="h-12 px-md rounded-md bg-surface border border-line text-ink text-body-fa focus:border-gold-ink focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-xs" dir="ltr">
            <span className="text-label-en text-ink-soft">English</span>
            <input
              type="text"
              maxLength={FIELD_LIMITS.SHORT_LABEL}
              value={form.projectsCtaEn}
              onChange={(e) => setForm({ ...form, projectsCtaEn: e.target.value })}
              className="h-12 px-md rounded-md bg-surface border border-line text-ink text-body-en focus:border-gold-ink focus:outline-none"
            />
          </label>
        </div>
      </div>

      {/* Focus Items */}
      {form.focusItems.map((focus, idx) => (
        <div key={idx} className="bg-surface border border-line rounded-lg p-lg flex flex-col gap-md">
          <span className="text-label-fa font-medium text-ink-soft">
            حوزه {idx + 1} عنوان
          </span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
            <label className="flex flex-col gap-xs">
              <span className="text-label-fa text-ink-soft">فارسی</span>
              <input
                type="text"
                maxLength={FIELD_LIMITS.TITLE}
                value={focus.titleFa}
                onChange={(e) => updateFocus(idx, 'titleFa', e.target.value)}
                className="h-12 px-md rounded-md bg-surface border border-line text-ink text-body-fa focus:border-gold-ink focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-xs" dir="ltr">
              <span className="text-label-en text-ink-soft">English</span>
              <input
                type="text"
                maxLength={FIELD_LIMITS.TITLE}
                value={focus.titleEn}
                onChange={(e) => updateFocus(idx, 'titleEn', e.target.value)}
                className="h-12 px-md rounded-md bg-surface border border-line text-ink text-body-en focus:border-gold-ink focus:outline-none"
              />
            </label>
          </div>
          <span className="text-label-fa font-medium text-ink-soft pt-xs">
            حوزه {idx + 1} توضیح
          </span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
            <label className="flex flex-col gap-xs">
              <span className="text-label-fa text-ink-soft">فارسی</span>
              <textarea
                maxLength={FIELD_LIMITS.INTRO_SHORT}
                value={focus.summaryFa}
                onChange={(e) => updateFocus(idx, 'summaryFa', e.target.value)}
                className="min-h-[100px] p-md rounded-md bg-surface border border-line text-ink text-body-fa focus:border-gold-ink focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-xs" dir="ltr">
              <span className="text-label-en text-ink-soft">English</span>
              <textarea
                maxLength={FIELD_LIMITS.INTRO_SHORT}
                value={focus.summaryEn}
                onChange={(e) => updateFocus(idx, 'summaryEn', e.target.value)}
                className="min-h-[100px] p-md rounded-md bg-surface border border-line text-ink text-body-en focus:border-gold-ink focus:outline-none"
              />
            </label>
          </div>
        </div>
      ))}

      {/* About Teaser */}
      <div className="bg-surface border border-line rounded-lg p-lg flex flex-col gap-sm">
        <span className="text-label-fa font-medium text-ink-soft">خلاصه درباره من</span>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
          <label className="flex flex-col gap-xs">
            <span className="text-label-fa text-ink-soft">فارسی</span>
            <textarea
              maxLength={FIELD_LIMITS.TEASER}
              value={form.aboutTeaserFa}
              onChange={(e) => setForm({ ...form, aboutTeaserFa: e.target.value })}
              className="min-h-[120px] p-md rounded-md bg-surface border border-line text-ink text-body-fa focus:border-gold-ink focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-xs" dir="ltr">
            <span className="text-label-en text-ink-soft">English</span>
            <textarea
              maxLength={FIELD_LIMITS.TEASER}
              value={form.aboutTeaserEn}
              onChange={(e) => setForm({ ...form, aboutTeaserEn: e.target.value })}
              className="min-h-[120px] p-md rounded-md bg-surface border border-line text-ink text-body-en focus:border-gold-ink focus:outline-none"
            />
          </label>
        </div>
      </div>

      <div className="pt-sm">
        <button
          type="button"
          onClick={() => onNavigate('admin-writings')}
          className="text-gold-ink text-label-fa underline underline-offset-[3px] hover:text-ink cursor-pointer"
        >
          بازگشت به نوشته‌ها
        </button>
      </div>
    </AdminLayout>
  );
}
