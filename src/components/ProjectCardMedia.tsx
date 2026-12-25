import { useState } from 'react';

interface ProjectCardMediaProps {
  imageUrl?: string;
  codeLabel: string;
  alt: string;
  aspectClass?: string;
}

export function ProjectCardMedia({
  imageUrl,
  codeLabel,
  alt,
  aspectClass = 'aspect-[4/3]',
}: ProjectCardMediaProps) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(imageUrl) && !failed;

  return (
    <div className={`${aspectClass} w-full bg-ink p-3 rounded-none overflow-hidden`}>
      <div className="relative w-full h-full border border-gold overflow-hidden bg-ink flex items-center justify-center">
        {showImage ? (
          <img
            src={imageUrl}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <span className="text-eyebrow-latin uppercase text-gold-soft" dir="ltr">
            {codeLabel}
          </span>
        )}
      </div>
    </div>
  );
}
