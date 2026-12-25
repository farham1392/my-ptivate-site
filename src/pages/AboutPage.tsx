import type { AboutContent, HomeContent, Language, PublicRoute } from '../types';

interface AboutPageProps {
  lang: Language;
  home: HomeContent;
  about: AboutContent;
  onNavigate: (route: PublicRoute) => void;
}

export function AboutPage({ lang, home, about, onNavigate }: AboutPageProps) {
  const isFa = lang === 'fa';
  const paragraphs = isFa ? about.paragraphsFa : about.paragraphsEn;

  return (
    <>
      {/* Page Title + Two-Column Editorial Split */}
      <section className="py-xl md:py-section border-b border-line">
        <div className="max-w-page-max mx-auto px-margin-mobile md:px-margin-desktop flex flex-col gap-xl">
          <div className="flex flex-col gap-xs">
            <p
              className={
                isFa
                  ? 'text-label-fa text-gold-ink'
                  : 'text-eyebrow-latin uppercase text-gold-ink'
              }
            >
              {isFa ? about.eyebrowFa : about.eyebrowEn}
            </p>
            <h1 className={isFa ? 'text-headline-fa text-ink' : 'text-headline-en text-ink'}>
              {isFa ? about.titleFa : about.titleEn}
            </h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-xl md:gap-gutter items-start">
            <div className="md:col-span-5">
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

            <div className="md:col-span-7 flex flex-col items-start gap-md max-w-[65ch]">
              {paragraphs.map((text, idx) => (
                <p
                  key={idx}
                  className={`text-ink text-pretty ${isFa ? 'text-body-fa' : 'text-body-en'}`}
                >
                  {text}
                </p>
              ))}

              <button
                type="button"
                onClick={() => onNavigate('resume')}
                className={`inline-flex items-center min-h-[44px] text-gold-ink underline underline-offset-[3px] hover:text-ink cursor-pointer transition-colors pt-xs ${
                  isFa ? 'text-body-fa' : 'text-body-en'
                }`}
              >
                {isFa ? 'مشاهده و دانلود رزومه' : 'Download Resume'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Working Principles */}
      <section className="py-xl md:py-section">
        <div className="max-w-page-max mx-auto px-margin-mobile md:px-margin-desktop flex flex-col gap-xl">
          <h2 className={isFa ? 'text-headline-fa text-ink' : 'text-headline-en text-ink'}>
            {isFa ? about.principlesHeadingFa : about.principlesHeadingEn}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter items-stretch">
            {about.principles.map((principle, idx) => (
              <article
                key={idx}
                className="bg-surface border border-line rounded-lg p-lg flex flex-col gap-md h-full"
              >
                <span className="w-6 h-px bg-gold" aria-hidden="true" />
                <h3 className={isFa ? 'text-title-fa text-ink' : 'text-title-en text-ink'}>
                  {isFa ? principle.titleFa : principle.titleEn}
                </h3>
                <p
                  className={`text-ink-soft text-pretty ${
                    isFa ? 'text-body-fa' : 'text-body-en'
                  }`}
                >
                  {isFa ? principle.bodyFa : principle.bodyEn}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Tools Band */}
      <section className="bg-parchment-deep py-xl md:py-section border-y border-line">
        <div className="max-w-page-max mx-auto px-margin-mobile md:px-margin-desktop flex flex-col gap-lg">
          <h2 className={isFa ? 'text-headline-fa text-ink' : 'text-headline-en text-ink'}>
            {isFa ? about.toolsHeadingFa : about.toolsHeadingEn}
          </h2>
          <p
            className={`text-ink-soft flex flex-wrap items-center gap-x-sm gap-y-xs ${
              isFa ? 'text-body-fa' : 'text-body-en'
            }`}
          >
            {about.tools.map((tool, idx) => (
              <span key={idx} className="inline-flex items-center gap-sm">
                <span>{isFa ? tool.fa : tool.en}</span>
                {idx < about.tools.length - 1 && (
                  <span className="text-gold" aria-hidden="true">
                    ·
                  </span>
                )}
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-xl md:py-section">
        <div className="max-w-page-max mx-auto px-margin-mobile md:px-margin-desktop flex flex-col items-start gap-lg">
          <p className={isFa ? 'text-title-fa text-ink' : 'text-title-en text-ink'}>
            {isFa ? about.ctaHeadingFa : about.ctaHeadingEn}
          </p>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className={`inline-flex items-center justify-center h-12 px-lg rounded-md bg-gold text-ink hover:bg-gold-soft cursor-pointer transition-colors ${
              isFa ? 'text-label-fa font-medium' : 'text-label-en font-medium'
            }`}
          >
            {isFa ? about.ctaButtonFa : about.ctaButtonEn}
          </button>
        </div>
      </section>
    </>
  );
}
