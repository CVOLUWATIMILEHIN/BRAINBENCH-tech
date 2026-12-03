import { IMAGES } from '../data/brainbenchData';

interface BrandMarkProps {
  inverted?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_CLASSES: Record<NonNullable<BrandMarkProps['size']>, string> = {
  sm: 'h-8 sm:h-9',
  md: 'h-10 sm:h-11',
  lg: 'h-12 sm:h-14',
};

export function BrandMark({ inverted = false, size = 'md' }: BrandMarkProps) {
  const heightClass = SIZE_CLASSES[size];

  if (inverted) {
    return (
      <span className="inline-flex items-center bg-white rounded-[8px] px-3 py-1.5 shadow-[0_4px_14px_rgba(0,0,0,0.22)] select-none shrink-0">
        <img
          src={IMAGES.logo}
          alt="Brainbench Technology — Brains for Innovative Solutions"
          className={`${heightClass} w-auto object-contain block`}
        />
      </span>
    );
  }

  return (
    <span className="inline-flex items-center select-none shrink-0">
      <img
        src={IMAGES.logo}
        alt="Brainbench Technology — Brains for Innovative Solutions"
        className={`${heightClass} w-auto object-contain block`}
      />
    </span>
  );
}
