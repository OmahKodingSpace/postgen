'use client';

interface Props {
  photos: string[];
  onReorder: (photos: string[]) => void;
  onRemove: (index: number) => void;
}

export default function PhotoPool({ photos, onReorder, onRemove }: Props) {
  const swap = (a: number, b: number) => {
    const next = [...photos];
    [next[a], next[b]] = [next[b], next[a]];
    onReorder(next);
  };

  if (photos.length === 0) return null;

  return (
    <div className="border-[2px] border-[#444]">
      <div className="px-4 py-2 border-b-[3px] border-[#444] flex items-center justify-between">
        <span className="text-xs tracking-[0.3em] text-[#AAAAAA]">PHOTO_ORDER</span>
        <span className="text-xs text-[#666]">{photos.length} photos</span>
      </div>
      <div className="grid grid-cols-4 sm:grid-cols-6 gap-0">
        {photos.map((photo, i) => (
          <div key={i} className="relative group border-r-[2px] border-b-[2px] border-[#444]/20">
            <img src={photo} alt="" className="w-full aspect-square object-cover" />
            <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1">
              <button
                onClick={() => swap(i, i - 1)}
                disabled={i === 0}
                className="px-1.5 py-0.5 text-xs bg-[#e0e0e0] text-[#141414] disabled:opacity-30"
              >
                ←
              </button>
              <span className="text-xs text-white font-bold">{String(i + 1).padStart(2, '0')}</span>
              <button
                onClick={() => swap(i, i + 1)}
                disabled={i === photos.length - 1}
                className="px-1.5 py-0.5 text-xs bg-[#e0e0e0] text-[#141414] disabled:opacity-30"
              >
                →
              </button>
              <button
                onClick={() => onRemove(i)}
                className="px-1.5 py-0.5 text-xs bg-[#e0e0e0] text-[#141414] ml-1"
              >
                ✕
              </button>
            </div>
            <span className="absolute bottom-0 left-0 text-xs bg-black/80 text-white px-1">
              {String(i + 1).padStart(2, '0')}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
