import { useState } from 'react';
import { Layers } from 'lucide-react';

interface EditorialImageProps {
  src?: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  objectPosition?: string;
  caption?: string;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[16/9]',
  objectPosition = 'object-center',
  caption,
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={`overflow-hidden ${className}`}>
      <div className={`relative w-full ${aspectClass} overflow-hidden bg-[#0A1628]`}>
        {src && !failed ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className={`w-full h-full object-cover ${objectPosition}`}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0A1628] via-[#11223D] to-[#0B4FD8]/40 p-6 text-center">
            <Layers className="w-8 h-8 text-slate-300 mb-3" strokeWidth={1.5} />
            <p className="text-sm font-medium text-white max-w-xs">{alt}</p>
            <p className="text-xs text-slate-300 mt-1">Brainbench Technology</p>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-xs text-slate-500 leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
