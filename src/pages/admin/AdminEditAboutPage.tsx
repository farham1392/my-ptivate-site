import { useState } from 'react';
import { AdminLayout } from '../../components/AdminLayout';
import { saveAboutContent } from '../../lib/dataService';
import { FIELD_LIMITS, type AboutContent, type AdminRoute } from '../../types';

interface AdminEditAboutPageProps {
  initialData: AboutContent;
  unreadCount: number;
  onNavigate: (route: AdminRoute | 'home') => void;
  onSignOut: () => void;
  onSaved: () => Promise<void>;
}

export function AdminEditAboutPage({
  initialData,
  unreadCount,
  onNavigate,
  onSignOut,
  onSaved,
}: AdminEditAboutPageProps) {
  const [form, setForm] = useState<AboutContent>(() => ({
    ...initialData,
    paragraphsFa: [...initialData.paragraphsFa],
    paragraphsEn: [...initialData.paragraphsEn],
    principles: initialData.principles.map((p) => ({ ...p })),
    tools: initialData.tools.map((t) => ({ ...t })),
  }));
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  const handleSave = async () => {
    setSaving(true);
    setStatus('');
    setError('');
    try {
      await saveAboutContent(form);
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
      title="ویرایش درباره من"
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
        <span className="text-label-fa font-medium text-ink-soft">عنوان صفحه</span>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
          <label className="flex flex-col gap-xs">
            <span className="text-label-fa text-ink-soft">فارسی</span>
            <input
              type="text"
              maxLength={FIELD_LIMITS.NAME}
              value={form.titleFa}
              onChange={(e) => setForm({ ...form, titleFa: e.target.value })}
              className="h-12 px-md rounded-md bg-surface border border-line text-ink text-body-fa focus:border-gold-ink focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-xs" dir="ltr">
            <span className="text-label-en text-ink-soft">English</span>
            <input
              type="text"
              maxLength={FIELD_LIMITS.NAME}
              value={form.titleEn}
              onChange={(e) => setForm({ ...form, titleEn: e.target.value })}
              className="h-12 px-md rounded-md bg-surface border border-line text-ink text-body-en focus:border-gold-ink focus:outline-none"
            />
          </label>
        </div>
      </div>

      <div className="bg-surface border border-line rounded-lg p-lg flex flex-col gap-md">
        <span className="text-label-fa font-medium text-ink-soft">پاراگراف‌های معرفی (هر خط یک پاراگراف)</span>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
          <label className="flex flex-col gap-xs">
            <span className="text-label-fa text-ink-soft">فارسی</span>
            <textarea
              value={form.paragraphsFa.join('\n\n')}
              onChange={(e) =>
                setForm({
                  ...form,
                  paragraphsFa: e.target.value.split(/\n{2,}/).slice(0, FIELD_LIMITS.MAX_PARAGRAPHS),
                })
              }
              className="min-h-[220px] p-md rounded-md bg-surface border border-line text-ink text-body-fa focus:border-gold-ink focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-xs" dir="ltr">
            <span className="text-label-en text-ink-soft">English</span>
            <textarea
              value={form.paragraphsEn.join('\n\n')}
              onChange={(e) =>
                setForm({
                  ...form,
                  paragraphsEn: e.target.value.split(/\n{2,}/).slice(0, FIELD_LIMITS.MAX_PARAGRAPHS),
                })
              }
              className="min-h-[220px] p-md rounded-md bg-surface border border-line text-ink text-body-en focus:border-gold-ink focus:outline-none"
            />
          </label>
        </div>
      </div>

      <section className="flex flex-col gap-md">
        <h2 className="text-title-fa text-ink">اصول شیوه کار</h2>
        {form.principles.map((p, idx) => (
          <div key={idx} className="bg-surface border border-line rounded-lg p-lg flex flex-col gap-md">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <label className="flex flex-col gap-xs">
                <span className="text-label-fa text-ink-soft">عنوان (فارسی)</span>
                <input
                  type="text"
                  maxLength={FIELD_LIMITS.TITLE}
                  value={p.titleFa}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      principles: prev.principles.map((it, i) =>
                        i === idx ? { ...it, titleFa: e.target.value } : it
                      ),
                    }))
                  }
                  className="h-12 px-md rounded-md bg-surface border border-line text-ink text-body-fa focus:border-gold-ink focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-xs" dir="ltr">
                <span className="text-label-en text-ink-soft">Title (English)</span>
                <input
                  type="text"
                  maxLength={FIELD_LIMITS.TITLE}
                  value={p.titleEn}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      principles: prev.principles.map((it, i) =>
                        i === idx ? { ...it, titleEn: e.target.value } : it
                      ),
                    }))
                  }
                  className="h-12 px-md rounded-md bg-surface border border-line text-ink text-body-en focus:border-gold-ink focus:outline-none"
                />
              </label>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <textarea
                maxLength={FIELD_LIMITS.INTRO_SHORT}
                value={p.bodyFa}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    principles: prev.principles.map((it, i) =>
                      i === idx ? { ...it, bodyFa: e.target.value } : it
                    ),
                  }))
                }
                className="min-h-[90px] p-md rounded-md bg-surface border border-line text-ink text-body-fa focus:border-gold-ink focus:outline-none"
              />
              <textarea
                dir="ltr"
                maxLength={FIELD_LIMITS.INTRO_SHORT}
                value={p.bodyEn}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    principles: prev.principles.map((it, i) =>
                      i === idx ? { ...it, bodyEn: e.target.value } : it
                    ),
                  }))
                }
                className="min-h-[90px] p-md rounded-md bg-surface border border-line text-ink text-body-en focus:border-gold-ink focus:outline-none"
              />
            </div>
          </div>
        ))}
      </section>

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
