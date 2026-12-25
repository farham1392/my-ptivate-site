import { useState } from 'react';
import type { Language, ProjectItem, ProjectsMetaContent } from '../types';
import { ProjectCardMedia } from '../components/ProjectCardMedia';

interface ProjectsPageProps {
  lang: Language;
  meta: ProjectsMetaContent;
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsPage({
  lang,
  meta,
  projects,
  onSelectProject,
}: ProjectsPageProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const isFa = lang === 'fa';

  const visibleProjects =
    activeCategory === 'all'
      ? projects
      : projects.filter((p) => p.categoryId === activeCategory);

  return (
    <div className="py-xl md:py-section">
      <div className="max-w-page-max mx-auto px-margin-mobile md:px-margin-desktop flex flex-col gap-xl">
        {/* Heading, Intro & Interactive Filter Buttons */}
        <div className="flex flex-col items-start gap-md">
          <h1 className={isFa ? 'text-headline-fa text-ink' : 'text-headline-en text-ink'}>
            {isFa ? meta.titleFa : meta.titleEn}
          </h1>
          <p
            className={`text-ink-soft max-w-[65ch] ${
              isFa ? 'text-body-fa' : 'text-body-en'
            }`}
          >
            {isFa ? meta.introFa : meta.introEn}
          </p>

          <div
            className="flex flex-wrap items-center gap-sm pt-xs"
            role="group"
            aria-label={isFa ? 'فیلتر پروژه‌ها' : 'Filter projects'}
          >
            <button
              type="button"
              aria-pressed={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              className={`inline-flex items-center h-9 px-md rounded-full cursor-pointer transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-ink ${
                isFa ? 'text-label-fa font-medium' : 'text-label-en font-medium'
              } ${
                activeCategory === 'all'
                  ? 'bg-ink text-parchment'
                  : 'bg-parchment-deep text-ink-soft hover:text-ink'
              }`}
            >
              {isFa ? 'همه' : 'All'}
            </button>

            {meta.categories.map((cat) => {
              const selected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`inline-flex items-center h-9 px-md rounded-full cursor-pointer transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-ink ${
                    isFa ? 'text-label-fa font-medium' : 'text-label-en font-medium'
                  } ${
                    selected
                      ? 'bg-ink text-parchment'
                      : 'bg-parchment-deep text-ink-soft hover:text-ink'
                  }`}
                >
                  {isFa ? cat.labelFa : cat.labelEn}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Grid */}
        {visibleProjects.length === 0 ? (
          <div className="py-xl border-t border-line">
            <p className={isFa ? 'text-body-fa text-ink-soft' : 'text-body-en text-ink-soft'}>
              {isFa ? 'پروژه‌ای در این دسته ثبت نشده است.' : 'No projects in this category yet.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter items-stretch">
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                onClick={() => onSelectProject(project)}
                className="group cursor-pointer bg-surface border border-line rounded-lg p-lg flex flex-col gap-md h-full transition-colors hover:border-gold"
              >
                <ProjectCardMedia
                  imageUrl={project.imageUrl}
                  codeLabel={project.codeLabel}
                  alt={isFa ? project.titleFa : project.titleEn}
                />

                <div className="flex flex-col gap-xs">
                  <div
                    className={`flex items-center gap-xs text-ink-soft ${
                      isFa ? 'text-label-fa' : 'text-label-en'
                    }`}
                  >
                    <span>{isFa ? project.categoryLabelFa : project.categoryLabelEn}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-meta-latin tabular-nums" dir="ltr">
                      {project.year}
                    </span>
                  </div>
                  <h2 className={isFa ? 'text-title-fa text-ink' : 'text-title-en text-ink'}>
                    {isFa ? project.titleFa : project.titleEn}
                  </h2>
                  <p className={isFa ? 'text-body-fa text-ink-soft' : 'text-body-en text-ink-soft'}>
                    {isFa ? project.outcomeFa : project.outcomeEn}
                  </p>
                </div>

                <div className="mt-auto pt-xs">
                  <span
                    className={`text-gold-ink underline underline-offset-[3px] group-hover:text-ink ${
                      isFa ? 'text-label-fa font-medium' : 'text-label-en font-medium'
                    }`}
                  >
                    {isFa ? 'دیدن جزئیات' : 'View Details'}
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
