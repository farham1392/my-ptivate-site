import { useState } from 'react';
import { AdminLayout } from '../../components/AdminLayout';
import { removeProject, saveProject, saveProjectsMetaContent } from '../../lib/dataService';
import {
  FIELD_LIMITS,
  type AdminRoute,
  type ProjectItem,
  type ProjectsMetaContent,
} from '../../types';

interface AdminEditProjectsPageProps {
  initialMeta: ProjectsMetaContent;
  initialProjects: ProjectItem[];
  unreadCount: number;
  onNavigate: (route: AdminRoute | 'home') => void;
  onSignOut: () => void;
  onSaved: () => Promise<void>;
}

export function AdminEditProjectsPage({
  initialMeta,
  initialProjects,
  unreadCount,
  onNavigate,
  onSignOut,
  onSaved,
}: AdminEditProjectsPageProps) {
  const [meta, setMeta] = useState<ProjectsMetaContent>({
    ...initialMeta,
    categories: initialMeta.categories.map((c) => ({ ...c })),
  });
  const [projects, setProjects] = useState<ProjectItem[]>(
    initialProjects.map((p) => ({ ...p }))
  );
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  const handleSaveMeta = async () => {
    setSaving(true);
    setStatus('');
    setError('');
    try {
      await saveProjectsMetaContent(meta);
      await onSaved();
      setStatus('اطلاعات صفحه ذخیره شد.');
    } catch {
      setError('ذخیره اطلاعات صفحه انجام نشد.');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveProject = async (proj: ProjectItem) => {
    setSaving(true);
    setStatus('');
    setError('');
    try {
      await saveProject(proj, false);
      await onSaved();
      setStatus(`پروژه «${proj.titleFa || proj.titleEn}» ذخیره شد.`);
    } catch {
      setError('ذخیره پروژه انجام نشد.');
    } finally {
      setSaving(false);
    }
  };

  const handleAddProject = async () => {
    const nextNum = projects.length + 1;
    const defaultCat = meta.categories[0] || {
      id: 'invention',
      labelFa: 'اختراع',
      labelEn: 'Invention',
    };
    const newProj: ProjectItem = {
      id: `project-${Date.now()}`,
      order: nextNum,
      featured: false,
      categoryId: defaultCat.id,
      categoryLabelFa: defaultCat.labelFa,
      categoryLabelEn: defaultCat.labelEn,
      year: '2025',
      codeLabel: `PROJECT ${String(nextNum).padStart(2, '0')}`,
      imageUrl: '',
      titleFa: 'پروژه جدید',
      titleEn: 'New Project',
      outcomeFa: 'خلاصه یک‌خطی دستاورد پروژه.',
      outcomeEn: 'One-line outcome summary for this project.',
      descriptionFa: '',
      descriptionEn: '',
      awardFa: '',
      awardEn: '',
    };
    setProjects((prev) => [...prev, newProj]);
    setSaving(true);
    try {
      await saveProject(newProj, true);
      await onSaved();
      setStatus('پروژه جدید اضافه شد.');
    } catch {
      setError('افزودن پروژه جدید انجام نشد.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteProject = async (id: string) => {
    setSaving(true);
    setStatus('');
    setError('');
    try {
      await removeProject(id);
      setProjects((prev) => prev.filter((p) => p.id !== id));
      await onSaved();
      setStatus('پروژه حذف شد.');
    } catch {
      setError('حذف پروژه انجام نشد.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminLayout
      title="ویرایش پروژه‌ها"
      activeNav="writings"
      unreadCount={unreadCount}
      onNavigate={onNavigate}
      onSignOut={onSignOut}
      headerAction={
        <button
          type="button"
          disabled={saving}
          onClick={handleSaveMeta}
          className="inline-flex items-center justify-center h-11 px-lg rounded-md bg-gold text-ink text-label-fa font-medium hover:bg-gold-soft disabled:opacity-60 cursor-pointer"
        >
          ذخیره عنوان صفحه
        </button>
      }
    >
      {status && <p role="status" className="text-label-fa text-gold-ink font-medium">{status}</p>}
      {error && <p role="alert" className="text-label-fa text-error">{error}</p>}

      <div className="bg-surface border border-line rounded-lg p-lg flex flex-col gap-md">
        <span className="text-label-fa font-medium text-ink-soft">معرفی صفحه پروژه‌ها</span>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
          <textarea
            maxLength={FIELD_LIMITS.INTRO_SHORT}
            value={meta.introFa}
            onChange={(e) => setMeta({ ...meta, introFa: e.target.value })}
            className="min-h-[90px] p-md rounded-md bg-surface border border-line text-ink text-body-fa focus:border-gold-ink focus:outline-none"
          />
          <textarea
            dir="ltr"
            maxLength={FIELD_LIMITS.INTRO_SHORT}
            value={meta.introEn}
            onChange={(e) => setMeta({ ...meta, introEn: e.target.value })}
            className="min-h-[90px] p-md rounded-md bg-surface border border-line text-ink text-body-en focus:border-gold-ink focus:outline-none"
          />
        </div>
      </div>

      <section className="flex flex-col gap-md">
        <div className="flex items-center justify-between">
          <h2 className="text-title-fa text-ink">فهرست پروژه‌ها</h2>
          <button
            type="button"
            onClick={handleAddProject}
            disabled={saving}
            className="text-gold-ink text-label-fa font-medium underline underline-offset-[3px] hover:text-ink cursor-pointer"
          >
            افزودن پروژه
          </button>
        </div>

        {projects.map((proj, idx) => (
          <div key={proj.id} className="bg-surface border border-line rounded-lg p-lg flex flex-col gap-md">
            <div className="flex flex-wrap items-center justify-between gap-md">
              <div className="flex items-center gap-md">
                <span className="text-meta-latin text-gold-ink" dir="ltr">{proj.codeLabel}</span>
                <label className="inline-flex items-center gap-xs text-label-fa text-ink cursor-pointer">
                  <input
                    type="checkbox"
                    checked={proj.featured}
                    onChange={(e) =>
                      setProjects((prev) =>
                        prev.map((it, i) => (i === idx ? { ...it, featured: e.target.checked } : it))
                      )
                    }
                    className="rounded-sm border-line text-gold-ink focus:ring-gold"
                  />
                  نمایش در صفحه خانه
                </label>
              </div>
              <div className="flex items-center gap-md">
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleSaveProject(proj)}
                  className="text-gold-ink text-label-fa font-medium underline underline-offset-[3px] hover:text-ink cursor-pointer"
                >
                  ذخیره پروژه
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleDeleteProject(proj.id)}
                  className="text-ink-soft hover:text-error text-label-fa cursor-pointer"
                >
                  حذف
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
              <label className="flex flex-col gap-xs" dir="ltr">
                <span className="text-label-en text-ink-soft">Year</span>
                <input
                  type="text"
                  maxLength={FIELD_LIMITS.YEAR}
                  value={proj.year}
                  onChange={(e) =>
                    setProjects((prev) =>
                      prev.map((it, i) => (i === idx ? { ...it, year: e.target.value } : it))
                    )
                  }
                  className="h-11 px-md rounded-md bg-surface border border-line text-ink text-meta-latin focus:border-gold-ink focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-xs">
                <span className="text-label-fa text-ink-soft">دسته</span>
                <select
                  value={proj.categoryId}
                  onChange={(e) => {
                    const found = meta.categories.find((c) => c.id === e.target.value);
                    setProjects((prev) =>
                      prev.map((it, i) =>
                        i === idx
                          ? {
                              ...it,
                              categoryId: e.target.value,
                              categoryLabelFa: found?.labelFa || it.categoryLabelFa,
                              categoryLabelEn: found?.labelEn || it.categoryLabelEn,
                            }
                          : it
                      )
                    );
                  }}
                  className="h-11 px-md rounded-md bg-surface border border-line text-ink text-body-fa focus:border-gold-ink focus:outline-none"
                >
                  {meta.categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.labelFa} / {cat.labelEn}
                    </option>
                  ))}
                </select>
              </label>
              <label className="flex flex-col gap-xs" dir="ltr">
                <span className="text-label-en text-ink-soft">Image URL</span>
                <input
                  type="text"
                  maxLength={FIELD_LIMITS.URL}
                  value={proj.imageUrl}
                  onChange={(e) =>
                    setProjects((prev) =>
                      prev.map((it, i) => (i === idx ? { ...it, imageUrl: e.target.value } : it))
                    )
                  }
                  className="h-11 px-md rounded-md bg-surface border border-line text-ink text-body-en focus:border-gold-ink focus:outline-none"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <input
                type="text"
                maxLength={FIELD_LIMITS.TITLE}
                value={proj.titleFa}
                onChange={(e) =>
                  setProjects((prev) =>
                    prev.map((it, i) => (i === idx ? { ...it, titleFa: e.target.value } : it))
                  )
                }
                placeholder="عنوان فارسی"
                className="h-11 px-md rounded-md bg-surface border border-line text-ink text-body-fa focus:border-gold-ink focus:outline-none"
              />
              <input
                type="text"
                dir="ltr"
                maxLength={FIELD_LIMITS.TITLE}
                value={proj.titleEn}
                onChange={(e) =>
                  setProjects((prev) =>
                    prev.map((it, i) => (i === idx ? { ...it, titleEn: e.target.value } : it))
                  )
                }
                placeholder="English title"
                className="h-11 px-md rounded-md bg-surface border border-line text-ink text-body-en focus:border-gold-ink focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <textarea
                maxLength={FIELD_LIMITS.OUTCOME}
                value={proj.outcomeFa}
                onChange={(e) =>
                  setProjects((prev) =>
                    prev.map((it, i) => (i === idx ? { ...it, outcomeFa: e.target.value } : it))
                  )
                }
                placeholder="دستاورد یک‌خطی (فارسی)"
                className="min-h-[80px] p-md rounded-md bg-surface border border-line text-ink text-body-fa focus:border-gold-ink focus:outline-none"
              />
              <textarea
                dir="ltr"
                maxLength={FIELD_LIMITS.OUTCOME}
                value={proj.outcomeEn}
                onChange={(e) =>
                  setProjects((prev) =>
                    prev.map((it, i) => (i === idx ? { ...it, outcomeEn: e.target.value } : it))
                  )
                }
                placeholder="One-line outcome (English)"
                className="min-h-[80px] p-md rounded-md bg-surface border border-line text-ink text-body-en focus:border-gold-ink focus:outline-none"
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
