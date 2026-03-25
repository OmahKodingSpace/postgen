'use client';

import type { CarouselSlide, SlideType } from '@/lib/templates';
import { SLIDE_PHOTO_COUNT } from '@/lib/templates';

interface Props {
  slide: CarouselSlide;
  totalPhotos: number;
  photosUsedBefore: number; // how many photos are consumed by slides before this one
  onChange: (updated: CarouselSlide) => void;
}

const photoLayouts: { type: SlideType; label: string }[] = [
  { type: 'cover', label: 'COVER' },
  { type: 'highlight', label: 'HIGHLIGHT' },
  { type: 'grid-2', label: 'GRID 2x1' },
  { type: 'grid-3', label: 'GRID 3' },
  { type: 'grid-4', label: 'GRID 2x2' },
];

const textLayouts: { type: SlideType; label: string }[] = [
  { type: 'recap', label: 'RECAP' },
  { type: 'closing', label: 'CLOSING' },
];

export default function SlideControls({ slide, totalPhotos, photosUsedBefore, onChange }: Props) {
  const isTextSlide = slide.type === 'recap' || slide.type === 'closing';
  const photosAvailable = totalPhotos - photosUsedBefore;

  return (
    <div className="border-[2px] border-[#444]">
      <div className="px-4 py-2 border-b-[3px] border-[#444]">
        <span className="text-xs tracking-[0.3em] text-[#AAAAAA]">SLIDE_SETTINGS</span>
      </div>

      <div className="p-4 space-y-4">
        {/* Color mode */}
        {!isTextSlide && (
          <div>
            <p className="text-xs tracking-[0.3em] text-[#AAAAAA] mb-2">COLOR</p>
            <div className="grid grid-cols-2 gap-0">
              <button
                onClick={() => onChange({ ...slide, grayscale: true })}
                className={`border-[2px] border-[#444] px-3 py-2 text-xs tracking-wide transition-all ${
                  slide.grayscale ? 'bg-[#e0e0e0] text-[#141414]' : 'text-[#AAAAAA] hover:bg-[#e0e0e0] hover:text-[#141414]'
                }`}
              >
                B&W
              </button>
              <button
                onClick={() => onChange({ ...slide, grayscale: false })}
                className={`border-[2px] border-[#444] -ml-[2px] px-3 py-2 text-xs tracking-wide transition-all ${
                  !slide.grayscale ? 'bg-[#e0e0e0] text-[#141414]' : 'text-[#AAAAAA] hover:bg-[#e0e0e0] hover:text-[#141414]'
                }`}
              >
                ORIGINAL
              </button>
            </div>
          </div>
        )}

        {/* Layout */}
        <div>
          <p className="text-xs tracking-[0.3em] text-[#AAAAAA] mb-2">LAYOUT</p>
          <div className="flex flex-wrap gap-0">
            {(isTextSlide ? textLayouts : photoLayouts).map((opt, i) => {
              const needed = SLIDE_PHOTO_COUNT[opt.type];
              const disabled = !isTextSlide && photosAvailable < needed;
              return (
                <button
                  key={opt.type}
                  onClick={() => !disabled && onChange({ ...slide, type: opt.type })}
                  disabled={disabled}
                  className={`border-[2px] border-[#444] px-3 py-2 text-xs tracking-wide transition-all ${
                    i > 0 ? '-ml-[2px]' : ''
                  } ${
                    slide.type === opt.type
                      ? 'bg-[#e0e0e0] text-[#141414]'
                      : disabled
                        ? 'text-[#333] cursor-not-allowed'
                        : 'text-[#AAAAAA] hover:bg-[#e0e0e0] hover:text-[#141414]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
          {!isTextSlide && (
            <p className="text-xs text-[#666] mt-2">
              {photosAvailable} photo{photosAvailable !== 1 ? 's' : ''} available for this slide
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
