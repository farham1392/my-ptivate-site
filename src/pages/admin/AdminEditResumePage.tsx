import { useState } from 'react';
import { AdminLayout } from '../../components/AdminLayout';
import { saveResumeContent } from '../../lib/dataService';
import { EMAIL_REGEX, FIELD_LIMITS, type AdminRoute, type ResumeContent } from '../../types';

interface AdminEditResumePageProps {
  initialData: ResumeContent;
  unreadCount: number;
  onNavigate: (route: AdminRoute | 'home') => void;
  onSignOut: () => void;
  onSaved: () => Promise<void>;
}

export function AdminEditResumePage({
  initialData,
  unreadCount,
  onNavigate,
  onSignOut,
  onSaved,
}: AdminEditResumePageProps) {
  const [form, setForm] = useState<ResumeContent>(() => ({
    ...initialData,
    expertise: initialData.expertise.map((i) => ({ ...i })),
    languages: initialData.languages.map((i) => ({ ...i })),
    experiences: initialData.experiences.map((i) => ({ ...i })),
    educations: initialData.educations.map((i) => ({ ...i })),
  }));
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [newSkillFa, setNewSkillFa] = useState('');
  const [newSkillEn, setNewSkillEn] = useState('');

  const handleSave = async () => {
    setStatus('');
    setError('');
    if (!EMAIL_REGEX.test(form.email.trim())) {
      setError('ایمیل را با شکل name@domain.com بنویسید.');
      return;
    }
    setSaving(true);
    try {
      await saveResumeContent(form);
      await onSaved();
      setStatus('ذخیره شد.');
    } catch {
      setError('ذخیره تغییرات انجام نشد.');
    } finally {
      setSaving(false);
    }
  };

  const addExperience = () => {
    if (form.experiences.length >= FIELD_LIMITS.MAX_EXPERIENCES) return;
    setForm((prev) => ({
      ...prev,
      experiences: [
        ...prev.experiences,
        {
          id: `exp-${Date.now()}`,
          year: '2025',
          titleFa: '',
          titleEn: '',
          orgFa: '',
          orgEn: '',
          summaryFa: '',
          summaryEn: '',
        },
      ],
    }));
  };

  const addEducation = () => {
    if (form.educations.length >= FIELD_LIMITS.MAX_EDUCATIONS) return;
    setForm((prev) => ({
      ...prev,
      educations: [
        ...prev.educations,
        {
          id: `edu-${Date.now()}`,
          year: '2025',
          degreeFa: '',
          degreeEn: '',
          schoolFa: '',
          schoolEn: '',
        },
      ],
    }));
  };

  const addSkill = () => {
    if (!newSkillFa.trim() && !newSkillEn.trim()) return;
    if (form.expertise.length >= FIELD_LIMITS.MAX_EXPERTISE) return;
    setForm((prev) => ({
      ...prev,
      expertise: [
        ...prev.expertise,
        { fa: newSkillFa.trim(), en: newSkillEn.trim() },
      ],
    }));
    setNewSkillFa('');
    setNewSkillEn('');
  };

  return (
    <AdminLayout
      title="ویرایش رزومه"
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

      {/* Role, City, Email, Short Bio */}
      <section className="flex flex-col gap-md">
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

        <div className="bg-surface border border-line rounded-lg p-lg flex flex-col gap-sm">
          <span className="text-label-fa font-medium text-ink-soft">شهر و ایمیل</span>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
            <label className="flex flex-col gap-xs">
              <span className="text-label-fa text-ink-soft">شهر (فارسی)</span>
              <input
                type="text"
                maxLength={FIELD_LIMITS.CITY}
                value={form.cityFa}
                onChange={(e) => setForm({ ...form, cityFa: e.target.value })}
                className="h-12 px-md rounded-md bg-surface border border-line text-ink text-body-fa focus:border-gold-ink focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-xs" dir="ltr">
              <span className="text-label-en text-ink-soft">City (English)</span>
              <input
                type="text"
                maxLength={FIELD_LIMITS.CITY}
                value={form.cityEn}
                onChange={(e) => setForm({ ...form, cityEn: e.target.value })}
                className="h-12 px-md rounded-md bg-surface border border-line text-ink text-body-en focus:border-gold-ink focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-xs" dir="ltr">
              <span className="text-label-en text-ink-soft">Email</span>
              <input
                type="email"
                maxLength={FIELD_LIMITS.EMAIL}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="h-12 px-md rounded-md bg-surface border border-line text-ink text-body-en focus:border-gold-ink focus:outline-none"
              />
            </label>
          </div>
        </div>

        <div className="bg-surface border border-line rounded-lg p-lg flex flex-col gap-sm">
          <span className="text-label-fa font-medium text-ink-soft">معرفی کوتاه</span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
            <label className="flex flex-col gap-xs">
              <span className="text-label-fa text-ink-soft">فارسی</span>
              <textarea
                maxLength={FIELD_LIMITS.INTRO}
                value={form.shortBioFa}
                onChange={(e) => setForm({ ...form, shortBioFa: e.target.value })}
                className="min-h-[110px] p-md rounded-md bg-surface border border-line text-ink text-body-fa focus:border-gold-ink focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-xs" dir="ltr">
              <span className="text-label-en text-ink-soft">English</span>
              <textarea
                maxLength={FIELD_LIMITS.INTRO}
                value={form.shortBioEn}
                onChange={(e) => setForm({ ...form, shortBioEn: e.target.value })}
                className="min-h-[110px] p-md rounded-md bg-surface border border-line text-ink text-body-en focus:border-gold-ink focus:outline-none"
              />
            </label>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="flex flex-col gap-md">
        <h2 className="text-title-fa text-ink">سوابق</h2>

        {form.experiences.map((exp, idx) => (
          <div key={exp.id} className="bg-surface border border-line rounded-lg p-lg flex flex-col gap-md">
            <div className="flex items-center justify-between gap-md">
              <label className="flex flex-col gap-xs w-40" dir="ltr">
                <span className="text-label-en text-ink-soft">سال / Year</span>
                <input
                  type="text"
                  maxLength={FIELD_LIMITS.YEAR}
                  value={exp.year}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      experiences: prev.experiences.map((it, i) =>
                        i === idx ? { ...it, year: e.target.value } : it
                      ),
                    }))
                  }
                  className="h-12 px-md rounded-md bg-surface border border-line text-ink text-meta-latin focus:border-gold-ink focus:outline-none"
                />
              </label>
              <button
                type="button"
                onClick={() =>
                  setForm((prev) => ({
                    ...prev,
                    experiences: prev.experiences.filter((_, i) => i !== idx),
                  }))
                }
                className="text-ink-soft hover:text-error text-label-fa cursor-pointer"
              >
                حذف
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <label className="flex flex-col gap-xs">
                <span className="text-label-fa text-ink-soft">عنوان / سمت (فارسی)</span>
                <input
                  type="text"
                  maxLength={FIELD_LIMITS.TITLE}
                  value={exp.titleFa}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      experiences: prev.experiences.map((it, i) =>
                        i === idx ? { ...it, titleFa: e.target.value } : it
                      ),
                    }))
                  }
                  className="h-12 px-md rounded-md bg-surface border border-line text-ink text-body-fa focus:border-gold-ink focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-xs" dir="ltr">
                <span className="text-label-en text-ink-soft">Role / Title (English)</span>
                <input
                  type="text"
                  maxLength={FIELD_LIMITS.TITLE}
                  value={exp.titleEn}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      experiences: prev.experiences.map((it, i) =>
                        i === idx ? { ...it, titleEn: e.target.value } : it
                      ),
                    }))
                  }
                  className="h-12 px-md rounded-md bg-surface border border-line text-ink text-body-en focus:border-gold-ink focus:outline-none"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <label className="flex flex-col gap-xs">
                <span className="text-label-fa text-ink-soft">سازمان / رویداد (فارسی)</span>
                <input
                  type="text"
                  maxLength={FIELD_LIMITS.ROLE}
                  value={exp.orgFa}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      experiences: prev.experiences.map((it, i) =>
                        i === idx ? { ...it, orgFa: e.target.value } : it
                      ),
                    }))
                  }
                  className="h-12 px-md rounded-md bg-surface border border-line text-ink text-body-fa focus:border-gold-ink focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-xs" dir="ltr">
                <span className="text-label-en text-ink-soft">Organization (English)</span>
                <input
                  type="text"
                  maxLength={FIELD_LIMITS.ROLE}
                  value={exp.orgEn}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      experiences: prev.experiences.map((it, i) =>
                        i === idx ? { ...it, orgEn: e.target.value } : it
                      ),
                    }))
                  }
                  className="h-12 px-md rounded-md bg-surface border border-line text-ink text-body-en focus:border-gold-ink focus:outline-none"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <label className="flex flex-col gap-xs">
                <span className="text-label-fa text-ink-soft">توضیح (فارسی)</span>
                <textarea
                  maxLength={FIELD_LIMITS.INTRO}
                  value={exp.summaryFa}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      experiences: prev.experiences.map((it, i) =>
                        i === idx ? { ...it, summaryFa: e.target.value } : it
                      ),
                    }))
                  }
                  className="min-h-[100px] p-md rounded-md bg-surface border border-line text-ink text-body-fa focus:border-gold-ink focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-xs" dir="ltr">
                <span className="text-label-en text-ink-soft">Summary (English)</span>
                <textarea
                  maxLength={FIELD_LIMITS.INTRO}
                  value={exp.summaryEn}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      experiences: prev.experiences.map((it, i) =>
                        i === idx ? { ...it, summaryEn: e.target.value } : it
                      ),
                    }))
                  }
                  className="min-h-[100px] p-md rounded-md bg-surface border border-line text-ink text-body-en focus:border-gold-ink focus:outline-none"
                />
              </label>
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={addExperience}
          className="text-gold-ink text-label-fa underline underline-offset-[3px] hover:text-ink w-fit cursor-pointer"
        >
          افزودن سابقه
        </button>
      </section>

      {/* Education */}
      <section className="flex flex-col gap-md">
        <h2 className="text-title-fa text-ink">تحصیلات</h2>

        {form.educations.map((edu, idx) => (
          <div key={edu.id} className="bg-surface border border-line rounded-lg p-lg flex flex-col gap-md">
            <div className="flex items-center justify-between gap-md">
              <label className="flex flex-col gap-xs w-48" dir="ltr">
                <span className="text-label-en text-ink-soft">سال / Year</span>
                <input
                  type="text"
                  maxLength={FIELD_LIMITS.YEAR}
                  value={edu.year}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      educations: prev.educations.map((it, i) =>
                        i === idx ? { ...it, year: e.target.value } : it
                      ),
                    }))
                  }
                  className="h-12 px-md rounded-md bg-surface border border-line text-ink text-meta-latin focus:border-gold-ink focus:outline-none"
                />
              </label>
              <button
                type="button"
                onClick={() =>
                  setForm((prev) => ({
                    ...prev,
                    educations: prev.educations.filter((_, i) => i !== idx),
                  }))
                }
                className="text-ink-soft hover:text-error text-label-fa cursor-pointer"
              >
                حذف
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <label className="flex flex-col gap-xs">
                <span className="text-label-fa text-ink-soft">مدرک (فارسی)</span>
                <input
                  type="text"
                  maxLength={FIELD_LIMITS.TITLE}
                  value={edu.degreeFa}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      educations: prev.educations.map((it, i) =>
                        i === idx ? { ...it, degreeFa: e.target.value } : it
                      ),
                    }))
                  }
                  className="h-12 px-md rounded-md bg-surface border border-line text-ink text-body-fa focus:border-gold-ink focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-xs" dir="ltr">
                <span className="text-label-en text-ink-soft">Degree (English)</span>
                <input
                  type="text"
                  maxLength={FIELD_LIMITS.TITLE}
                  value={edu.degreeEn}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      educations: prev.educations.map((it, i) =>
                        i === idx ? { ...it, degreeEn: e.target.value } : it
                      ),
                    }))
                  }
                  className="h-12 px-md rounded-md bg-surface border border-line text-ink text-body-en focus:border-gold-ink focus:outline-none"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <label className="flex flex-col gap-xs">
                <span className="text-label-fa text-ink-soft">دانشگاه / مرکز (فارسی)</span>
                <input
                  type="text"
                  maxLength={FIELD_LIMITS.ROLE}
                  value={edu.schoolFa}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      educations: prev.educations.map((it, i) =>
                        i === idx ? { ...it, schoolFa: e.target.value } : it
                      ),
                    }))
                  }
                  className="h-12 px-md rounded-md bg-surface border border-line text-ink text-body-fa focus:border-gold-ink focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-xs" dir="ltr">
                <span className="text-label-en text-ink-soft">University / Center (English)</span>
                <input
                  type="text"
                  maxLength={FIELD_LIMITS.ROLE}
                  value={edu.schoolEn}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      educations: prev.educations.map((it, i) =>
                        i === idx ? { ...it, schoolEn: e.target.value } : it
                      ),
                    }))
                  }
                  className="h-12 px-md rounded-md bg-surface border border-line text-ink text-body-en focus:border-gold-ink focus:outline-none"
                />
              </label>
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={addEducation}
          className="text-gold-ink text-label-fa underline underline-offset-[3px] hover:text-ink w-fit cursor-pointer"
        >
          افزودن تحصیل
        </button>
      </section>

      {/* Skills */}
      <section className="flex flex-col gap-md">
        <h2 className="text-title-fa text-ink">مهارت‌ها و تخصص</h2>
        <div className="bg-surface border border-line rounded-lg p-lg flex flex-col gap-md">
          <div className="flex flex-col gap-xs">
            {form.expertise.map((skill, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between py-xs border-b border-line last:border-b-0"
              >
                <span className="text-body-fa text-ink">
                  {skill.fa} <span className="text-ink-soft">/</span>{' '}
                  <span dir="ltr" className="text-body-en">{skill.en}</span>
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setForm((prev) => ({
                      ...prev,
                      expertise: prev.expertise.filter((_, i) => i !== idx),
                    }))
                  }
                  className="text-ink-soft hover:text-error text-label-fa cursor-pointer"
                >
                  حذف
                </button>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-sm pt-xs">
            <input
              type="text"
              placeholder="مهارت (فارسی)"
              value={newSkillFa}
              onChange={(e) => setNewSkillFa(e.target.value)}
              className="h-11 px-md rounded-md bg-surface border border-line text-ink text-body-fa focus:border-gold-ink focus:outline-none"
            />
            <input
              type="text"
              dir="ltr"
              placeholder="Skill (English)"
              value={newSkillEn}
              onChange={(e) => setNewSkillEn(e.target.value)}
              className="h-11 px-md rounded-md bg-surface border border-line text-ink text-body-en focus:border-gold-ink focus:outline-none"
            />
            <button
              type="button"
              onClick={addSkill}
              className="h-11 px-md rounded-md bg-parchment-deep text-ink text-label-fa font-medium hover:bg-gold-soft cursor-pointer transition-colors"
            >
              افزودن مهارت
            </button>
          </div>
        </div>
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
