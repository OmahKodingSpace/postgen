'use client';

import { useCallback } from 'react';

interface Props {
  onPhotosAdded: (dataUrls: string[]) => void;
  photoCount: number;
}

export default function PhotoUploader({ onPhotosAdded, photoCount }: Props) {
  const handleFiles = useCallback((files: FileList | null) => {
    if (!files) return;
    const promises = Array.from(files).map((file) => {
      return new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.readAsDataURL(file);
      });
    });
    Promise.all(promises).then(onPhotosAdded);
  }, [onPhotosAdded]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    handleFiles(e.dataTransfer.files);
  }, [handleFiles]);

  return (
    <div
      onDrop={handleDrop}
      onDragOver={(e) => e.preventDefault()}
      className="border-[2px] border-dashed border-[#444] hover:border-[#888] p-8 text-center transition-colors cursor-pointer"
      onClick={() => {
        const input = document.createElement('input');
        input.type = 'file';
        input.multiple = true;
        input.accept = 'image/*';
        input.onchange = () => handleFiles(input.files);
        input.click();
      }}
    >
      <p className="text-sm tracking-wide text-[#AAAAAA] mb-2">&gt; DROP_PHOTOS_HERE</p>
      <p className="text-xs text-[#666]">or click to browse — JPG, PNG, WebP</p>
      {photoCount > 0 && (
        <p className="text-xs text-[#e0e0e0] mt-4 tracking-wide">{photoCount} PHOTO{photoCount !== 1 ? 'S' : ''} LOADED</p>
      )}
    </div>
  );
}
