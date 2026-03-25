'use client';

import type { CarouselSlide } from '@/lib/templates';

interface Props {
  slides: CarouselSlide[];
  activeIndex: number;
  onSelect: (index: number) => void;
  onMoveSlide: (from: number, to: number) => void;
  onRemoveSlide: (index: number) => void;
}

export default function SlideStrip({ slides, activeIndex, onSelect, onMoveSlide, onRemoveSlide }: Props) {
  return (
    <div className="flex gap-0 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
      {slides.map((slide, i) => (
        <div
          key={slide.id}
          className={`flex-shrink-0 border-[2px] border-[#444] cursor-pointer transition-all ${
            i > 0 ? '-ml-[2px]' : ''
          } ${i === activeIndex ? 'bg-[#e0e0e0] text-[#141414]' : 'bg-[#141414] text-[#e0e0e0] hover:bg-[#121212]'}`}
          style={{ minWidth: 110 }}
        >
          <div onClick={() => onSelect(i)} className="px-3 pt-3 pb-1">
            <p className="text-xs tracking-wide mb-1">{String(i + 1).padStart(2, '0')}</p>
            <p className="text-xs font-bold tracking-wider">{slide.type.toUpperCase().replace('-', ' ')}</p>
          </div>
          <div className="flex border-t border-[#444]/20 mt-1">
            <button
              onClick={(e) => { e.stopPropagation(); onMoveSlide(i, i - 1); }}
              disabled={i === 0}
              className={`flex-1 text-xs py-1 disabled:opacity-20 ${
                i === activeIndex ? 'hover:bg-black/10' : 'hover:bg-white/10'
              }`}
            >
              ←
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); onMoveSlide(i, i + 1); }}
              disabled={i === slides.length - 1}
              className={`flex-1 text-xs py-1 disabled:opacity-20 border-l border-[#444]/20 ${
                i === activeIndex ? 'hover:bg-black/10' : 'hover:bg-white/10'
              }`}
            >
              →
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); onRemoveSlide(i); }}
              disabled={slides.length <= 1}
              className={`flex-1 text-xs py-1 disabled:opacity-20 border-l border-[#444]/20 ${
                i === activeIndex ? 'hover:bg-black/10' : 'hover:bg-white/10'
              }`}
            >
              ✕
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
