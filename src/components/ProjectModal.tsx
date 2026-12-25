import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { Language, ProjectItem } from '../types';
import { ProjectCardMedia } from './ProjectCardMedia';

interface ProjectModalProps {
  project: ProjectItem | null;
  lang: Language;
  onClose: () => void;
}

export function ProjectModal({ project, lang, onClose }: ProjectModalProps) {
  const isFa = lang === 'fa';

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const title = isFa ? project.titleFa : project.titleEn;
  const outcome = isFa ? project.outcomeFa : project.outcomeEn;
  const description = isFa ? project.descriptionFa : project.descriptionEn;
  const category = isFa ? project.categoryLabelFa : project.categoryLabelEn;
  const award = isFa ? project.awardFa : project.awardEn;

  return (
    <div
      className="fixed inset-0 z-50 bg-ink/80 flex items-center justify-center p-margin-mobile md:p-xl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-surface border border-gold rounded-lg p-lg md:p-xl flex flex-col gap-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-md">
          <div className="flex flex-col gap-xs">
            <div className="flex flex-wrap items-center gap-sm text-gold-ink">
              <span className="text-eyebrow-latin uppercase" dir="ltr">
                {project.codeLabel}
              </span>
              <span aria-hidden="true">·</span>
              <span className={isFa ? 'text-label-fa' : 'text-label-en'}>{category}</span>
              <span aria-hidden="true">·</span>
              <span className="text-meta-latin" dir="ltr">
                {project.year}
              </span>
            </div>
            <h2
              id="project-modal-title"
              className={isFa ? 'text-headline-fa text-ink' : 'text-headline-en text-ink'}
            >
              {title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={isFa ? 'بستن' : 'Close'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-line text-ink hover:bg-parchment-deep cursor-pointer shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-ink"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <ProjectCardMedia
          imageUrl={project.imageUrl}
          codeLabel={project.codeLabel}
          alt={title}
          aspectClass="aspect-[16/10]"
        />

        {award && (
          <div className="border-y border-line py-md flex flex-col gap-xs">
            <span
              className={`text-gold-ink ${isFa ? 'text-label-fa' : 'text-label-en uppercase tracking-wider'}`}
            >
              {isFa ? 'افتخار ثبت‌شده' : 'Recognition'}
            </span>
            <p className={isFa ? 'text-body-fa font-medium text-ink' : 'text-body-en font-medium text-ink'}>
              {award}
            </p>
          </div>
        )}

        <div className="flex flex-col gap-md max-w-[65ch]">
          <p className={isFa ? 'text-body-fa font-medium text-ink' : 'text-body-en font-medium text-ink'}>
            {outcome}
          </p>
          {description && (
            <p className={isFa ? 'text-body-fa text-ink-soft text-pretty' : 'text-body-en text-ink-soft text-pretty'}>
              {description}
            </p>
          )}
        </div>

        <div className="pt-sm flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className={`h-11 px-lg rounded-md bg-gold text-ink hover:bg-gold-soft cursor-pointer transition-colors ${
              isFa ? 'text-label-fa' : 'text-label-en font-medium'
            }`}
          >
            {isFa ? 'بستن جزئیات' : 'Close Details'}
          </button>
        </div>
      </div>
    </div>
  );
}
