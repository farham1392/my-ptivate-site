import type { HomeContent, Language, ProjectItem, PublicRoute } from '../types';
import { ProjectCardMedia } from '../components/ProjectCardMedia';

interface HomePageProps {
  lang: Language;
  home: HomeContent;
  projects: ProjectItem[];
  onNavigate: (route: PublicRoute) => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function HomePage({
  lang,
  home,
  projects,
  onNavigate,
  onSelectProject,
}: HomePageProps) {
  const isFa = lang === 'fa';
  const featured = projects.filter((p) => p.featured).slice(0, 2);
  const shownProjects = featured.length >= 2 ? featured : projects.slice(0, 2);

  return (
    <>
      {/* Full-Bleed Ink Hero Band */}
      <section className="bg-ink text-on-ink py-xl md:py-section">
        <div className="max-w-page-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-12 gap-xl md:gap-gutter items-center">
          <div className="md:col-span-7 flex flex-col items-start gap-md">
            <p className="text-eyebrow-latin uppercase text-gold-soft" dir="ltr">
              {home.eyebrowEn}
            </p>

            <h1
              className={`text-on-ink text-balance ${
                isFa ? 'text-display-fa' : 'text-display-en'
              }`}
            >
              {isFa ? home.nameFa : home.nameEn}
            </h1>

            <p className={isFa ? 'text-title-fa text-muted-on-ink' : 'text-title-en text-muted-on-ink'}>
              {isFa ? home.roleFa : home.roleEn}
            </p>

            <p
              className={`text-on-ink max-w-[65ch] text-pretty pt-xs ${
                isFa ? 'text-body-fa' : 'text-body-en'
              }`}
            >
              {isFa ? home.introFa : home.introEn}
            </p>

            <div className="flex flex-wrap items-center gap-md pt-md">
              <button
                type="button"
                onClick={() => onNavigate('resume')}
                className={`inline-flex items-center justify-center h-12 px-lg rounded-md bg-gold text-ink hover:bg-gold-soft cursor-pointer transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-soft ${
                  isFa ? 'text-label-fa font-medium' : 'text-label-en font-medium'
                }`}
              >
                {isFa ? home.resumeCtaFa : home.resumeCtaEn}
              </button>

              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className={`inline-flex items-center justify-center h-12 px-lg rounded-md bg-transparent border border-gold-soft text-on-ink hover:bg-gold-soft/10 cursor-pointer transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-soft ${
                  isFa ? 'text-label-fa font-medium' : 'text-label-en font-medium'
                }`}
              >
                {isFa ? home.projectsCtaFa : home.projectsCtaEn}
              </button>
            </div>
          </div>

          {/* 4:5 Sharp Portrait Frame */}
          <div className="md:col-span-5 flex md:justify-end">
            <div className="w-full max-w-[340px] aspect-[4/5] rounded-none border border-gold p-sm bg-parchment">
              <div className="w-full h-full bg-ink flex items-center justify-center">
                <span
                  className={
                    isFa
                      ? 'text-display-fa text-gold-soft select-none'
                      : 'text-display-en text-gold-soft select-none'
                  }
                >
                  {isFa
                    ? (home.nameFa || 'ف').charAt(0)
                    : (home.nameEn || 'F').charAt(0).toUpperCase()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Facts Row */}
      <section className="py-xl md:py-section border-b border-line">
        <div className="max-w-page-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-3 gap-xl md:gap-gutter">
          {home.focusItems.map((item, idx) => (
            <div key={idx} className="flex flex-col items-start gap-sm">
              <span className="w-6 h-px bg-gold" aria-hidden="true" />
              <h2 className={isFa ? 'text-title-fa text-ink' : 'text-title-en text-ink'}>
                {isFa ? item.titleFa : item.titleEn}
              </h2>
              <p
                className={`text-ink-soft text-pretty ${
                  isFa ? 'text-body-fa' : 'text-body-en'
                }`}
              >
                {isFa ? item.summaryFa : item.summaryEn}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-xl md:py-section border-b border-line">
        <div className="max-w-page-max mx-auto px-margin-mobile md:px-margin-desktop flex flex-col gap-xl">
          <div className="flex items-baseline justify-between gap-lg">
            <h2 className={isFa ? 'text-headline-fa text-ink' : 'text-headline-en text-ink'}>
              {isFa ? 'پروژه‌های برگزیده' : 'Featured Projects'}
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className={`text-gold-ink underline underline-offset-[3px] hover:text-ink cursor-pointer transition-colors ${
                isFa ? 'text-body-fa' : 'text-body-en'
              }`}
            >
              {isFa ? 'همه پروژه‌ها' : 'All Projects'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter items-stretch">
            {shownProjects.map((project) => (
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
                    <span className="text-meta-latin" dir="ltr">
                      {project.year}
                    </span>
                  </div>
                  <h3 className={isFa ? 'text-title-fa text-ink' : 'text-title-en text-ink'}>
                    {isFa ? project.titleFa : project.titleEn}
                  </h3>
                  <p className={isFa ? 'text-body-fa text-ink-soft' : 'text-body-en text-ink-soft'}>
                    {isFa ? project.outcomeFa : project.outcomeEn}
                  </p>
                </div>
                <div className="mt-auto pt-xs">
                  <span
                    className={`text-gold-ink underline underline-offset-[3px] group-hover:text-ink ${
                      isFa ? 'text-label-fa' : 'text-label-en font-medium'
                    }`}
                  >
                    {isFa ? 'دیدن جزئیات' : 'View Details'}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Narrow About Teaser */}
      <section className="py-xl md:py-section">
        <div className="max-w-page-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="max-w-[65ch] flex flex-col items-start gap-md">
            <span className="w-6 h-px bg-gold" aria-hidden="true" />
            <p className={`text-ink text-pretty ${isFa ? 'text-body-fa' : 'text-body-en'}`}>
              {isFa ? home.aboutTeaserFa : home.aboutTeaserEn}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className={`inline-flex items-center min-h-[44px] text-gold-ink underline underline-offset-[3px] hover:text-ink cursor-pointer transition-colors ${
                isFa ? 'text-body-fa' : 'text-body-en'
              }`}
            >
              {isFa ? home.moreAboutFa : home.moreAboutEn}
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
