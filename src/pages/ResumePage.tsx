import type { HomeContent, Language, ResumeContent } from '../types';

interface ResumePageProps {
  lang: Language;
  home: HomeContent;
  resume: ResumeContent;
}

export function ResumePage({ lang, home, resume }: ResumePageProps) {
  const isFa = lang === 'fa';
  const name = isFa ? home.nameFa : home.nameEn;

  return (
    <div className="py-xl md:py-section">
      <div className="max-w-page-max mx-auto px-margin-mobile md:px-margin-desktop flex flex-col gap-xl">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-lg pb-xl border-b border-line">
          <div className="flex flex-col gap-xs">
            <p
              className={
                isFa
                  ? 'text-label-fa text-gold-ink'
                  : 'text-eyebrow-latin uppercase text-gold-ink'
              }
            >
              {isFa ? resume.eyebrowFa : resume.eyebrowEn}
            </p>
            <h1 className={isFa ? 'text-headline-fa text-ink' : 'text-headline-en text-ink'}>
              {isFa ? resume.titleFa : resume.titleEn}
            </h1>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className={`no-print inline-flex items-center justify-center h-12 px-lg rounded-md bg-gold text-ink hover:bg-gold-soft cursor-pointer transition-colors w-fit ${
              isFa ? 'text-label-fa font-medium' : 'text-label-en font-medium'
            }`}
          >
            {isFa ? 'دانلود PDF' : 'Download PDF'}
          </button>
        </div>

        {/* Two-Column Body: Sticky Sidebar + Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl lg:gap-gutter items-start">
          <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-surface border border-line rounded-lg p-lg flex flex-col gap-lg">
            <div className="flex flex-col gap-xs">
              <h2 className={isFa ? 'text-title-fa text-ink' : 'text-title-en text-ink'}>
                {name}
              </h2>
              <p className={isFa ? 'text-body-fa text-ink-soft' : 'text-body-en text-ink-soft'}>
                {isFa ? resume.roleFa : resume.roleEn}
              </p>
              <p
                className={`text-ink-soft pt-xs ${
                  isFa ? 'text-label-fa' : 'text-label-en font-medium'
                }`}
              >
                {isFa ? resume.cityFa : resume.cityEn}
              </p>
              <p
                className={`text-ink-soft pt-xs ${
                  isFa ? 'text-body-fa' : 'text-body-en'
                }`}
              >
                {isFa ? resume.shortBioFa : resume.shortBioEn}
              </p>
              <a
                href={`mailto:${resume.email}`}
                dir="ltr"
                className="text-meta-latin text-gold-ink underline underline-offset-[3px] hover:text-ink w-fit pt-xs"
              >
                {resume.email}
              </a>
            </div>

            <div className="border-t border-line pt-lg flex flex-col gap-sm">
              <h3
                className={`text-ink font-medium ${
                  isFa ? 'text-label-fa' : 'text-label-en'
                }`}
              >
                {isFa ? 'تخصص' : 'Expertise'}
              </h3>
              <ul className="flex flex-col gap-xs">
                {resume.expertise.map((item, idx) => (
                  <li
                    key={idx}
                    className={`text-ink-soft ${isFa ? 'text-body-fa' : 'text-body-en'}`}
                  >
                    {isFa ? item.fa : item.en}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-line pt-lg flex flex-col gap-sm">
              <h3
                className={`text-ink font-medium ${
                  isFa ? 'text-label-fa' : 'text-label-en'
                }`}
              >
                {isFa ? 'زبان‌ها' : 'Languages'}
              </h3>
              <p className={`text-ink-soft ${isFa ? 'text-body-fa' : 'text-body-en'}`}>
                {resume.languages
                  .map((item) => (isFa ? item.fa : item.en))
                  .join(' · ')}
              </p>
            </div>
          </aside>

          {/* Vertical Timeline */}
          <div className="lg:col-span-8 flex flex-col gap-xxl">
            <section
              aria-label={isFa ? 'سوابق و افتخارات' : 'Experience and Honors'}
              className="relative border-s border-line ps-lg flex flex-col gap-xl"
            >
              {resume.experiences.map((exp) => (
                <article key={exp.id} className="relative flex flex-col items-start gap-xs">
                  <span
                    className={`w-2 h-2 bg-gold rounded-none absolute top-2 ${
                      isFa ? '-right-lg translate-x-1/2' : '-left-lg -translate-x-1/2'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="text-meta-latin text-gold-ink tabular-nums" dir="ltr">
                    {exp.year}
                  </span>
                  <h3 className={isFa ? 'text-title-fa text-ink' : 'text-title-en text-ink'}>
                    {isFa ? exp.titleFa : exp.titleEn}
                  </h3>
                  <p className={isFa ? 'text-body-fa text-ink-soft font-medium' : 'text-body-en text-ink-soft font-medium'}>
                    {isFa ? exp.orgFa : exp.orgEn}
                  </p>
                  <p
                    className={`text-ink-soft max-w-[65ch] text-pretty pt-xs ${
                      isFa ? 'text-body-fa' : 'text-body-en'
                    }`}
                  >
                    {isFa ? exp.summaryFa : exp.summaryEn}
                  </p>
                </article>
              ))}
            </section>

            {/* Education */}
            <section className="flex flex-col gap-lg">
              <h2 className={isFa ? 'text-headline-fa text-ink' : 'text-headline-en text-ink'}>
                {isFa ? 'تحصیلات' : 'Education'}
              </h2>
              <div className="relative border-s border-line ps-lg flex flex-col gap-xl">
                {resume.educations.map((edu) => (
                  <article key={edu.id} className="relative flex flex-col items-start gap-xs">
                    <span
                      className={`w-2 h-2 bg-gold rounded-none absolute top-2 ${
                        isFa ? '-right-lg translate-x-1/2' : '-left-lg -translate-x-1/2'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="text-meta-latin text-gold-ink tabular-nums" dir="ltr">
                      {edu.year}
                    </span>
                    <h3 className={isFa ? 'text-title-fa text-ink' : 'text-title-en text-ink'}>
                      {isFa ? edu.degreeFa : edu.degreeEn}
                    </h3>
                    <p className={isFa ? 'text-body-fa text-ink-soft' : 'text-body-en text-ink-soft'}>
                      {isFa ? edu.schoolFa : edu.schoolEn}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
