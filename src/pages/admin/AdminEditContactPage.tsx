import { useState } from 'react';
import { AdminLayout } from '../../components/AdminLayout';
import { saveContactContent } from '../../lib/dataService';
import { EMAIL_REGEX, FIELD_LIMITS, type AdminRoute, type ContactContent } from '../../types';

interface AdminEditContactPageProps {
  initialData: ContactContent;
  unreadCount: number;
  onNavigate: (route: AdminRoute | 'home') => void;
  onSignOut: () => void;
  onSaved: () => Promise<void>;
}

export function AdminEditContactPage({
  initialData,
  unreadCount,
  onNavigate,
  onSignOut,
  onSaved,
}: AdminEditContactPageProps) {
  const [form, setForm] = useState<ContactContent>({ ...initialData });
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  const handleSave = async () => {
    setStatus('');
    setError('');
    if (!EMAIL_REGEX.test(form.email.trim())) {
      setError('ایمیل را با شکل name@domain.com بنویسید.');
      return;
    }
    setSaving(true);
    try {
      await saveContactContent(form);
      await onSaved();
      setStatus('ذخیره شد.');
    } catch {
      setError('ذخیره تغییرات انجام نشد.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminLayout
      title="ویرایش تماس"
      activeNav="writings"
      unreadCount={unreadCount}
      onNavigate={onNavigate}
      onSignOut={onSignOut}
      headerAction={
        <button
          type="button"
          disabled={saving}
          onClick={handleSave}
          className="inline-flex items-center justify-center h-11 px-lg rounded-md bg-gold text-ink text-label-fa font-medium hover:bg-gold-soft disabled:opacity-60 cursor-pointer"
        >
          {saving ? 'در حال ذخیره...' : 'ذخیره'}
        </button>
      }
    >
      {status && <p role="status" className="text-label-fa text-gold-ink font-medium">{status}</p>}
      {error && <p role="alert" className="text-label-fa text-error">{error}</p>}

      <div className="bg-surface border border-line rounded-lg p-lg flex flex-col gap-md">
        <span className="text-label-fa font-medium text-ink-soft">توضیح صفحه تماس</span>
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

      <div className="bg-surface border border-line rounded-lg p-lg flex flex-col gap-md" dir="ltr">
        <label className="flex flex-col gap-xs">
          <span className="text-label-en text-ink-soft">Public Email</span>
          <input
            type="email"
            maxLength={FIELD_LIMITS.EMAIL}
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="h-12 px-md rounded-md bg-surface border border-line text-ink text-body-en focus:border-gold-ink focus:outline-none"
          />
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
          <label className="flex flex-col gap-xs">
            <span className="text-label-en text-ink-soft">LinkedIn URL</span>
            <input
              type="url"
              maxLength={FIELD_LIMITS.URL}
              value={form.linkedinUrl}
              onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })}
              className="h-12 px-md rounded-md bg-surface border border-line text-ink text-body-en focus:border-gold-ink focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-xs">
            <span className="text-label-en text-ink-soft">GitHub URL</span>
            <input
              type="url"
              maxLength={FIELD_LIMITS.URL}
              value={form.githubUrl}
              onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
              className="h-12 px-md rounded-md bg-surface border border-line text-ink text-body-en focus:border-gold-ink focus:outline-none"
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
