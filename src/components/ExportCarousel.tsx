'use client';

import { useState, useRef, useCallback } from 'react';
import { Stage } from 'react-konva';
import type Konva from 'konva';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import { W, H } from '@/lib/canvas-utils';
import type { CarouselSlide } from '@/lib/templates';
import { generateCaption, resolveSlidePhotos } from '@/lib/templates';
import CoverSlide from './slides/CoverSlide';
import HighlightSlide from './slides/HighlightSlide';
import GridSlide from './slides/GridSlide';
import RecapSlide from './slides/RecapSlide';
import ClosingSlide from './slides/ClosingSlide';

interface Props {
  slides: CarouselSlide[];
  photos: string[];
  eventLabel: string;
  eventCode: string;
  date: string;
  recap: string;
  tags: string[];
}

export default function ExportCarousel({ slides, photos, eventLabel, eventCode, date, recap, tags }: Props) {
  const [exporting, setExporting] = useState(false);
  const [progress, setProgress] = useState(0);
  const stageRef = useRef<Konva.Stage>(null);

  const allSlidePhotos = resolveSlidePhotos(photos, slides);

  const exportAll = useCallback(async () => {
    setExporting(true);
    const zip = new JSZip();

    for (let i = 0; i < slides.length; i++) {
      setProgress(i + 1);
      await new Promise(resolve => setTimeout(resolve, 200));

      const stage = stageRef.current;
      if (!stage) continue;

      const dataUrl = stage.toDataURL({ pixelRatio: W / stage.width() });
      const data = dataUrl.split(',')[1];
      zip.file(`slide-${String(i + 1).padStart(2, '0')}.png`, data, { base64: true });
    }

    const caption = generateCaption(eventLabel, date, recap, tags);
    zip.file('caption.txt', caption);

    const blob = await zip.generateAsync({ type: 'blob' });
    saveAs(blob, `ok-${eventLabel.toLowerCase().replace(/\s+/g, '-')}-carousel.zip`);
    setExporting(false);
    setProgress(0);
  }, [slides, photos, eventLabel, eventCode, date, recap, tags]);

  const currentExportSlide = exporting ? slides[progress - 1] : null;
  const currentExportPhotos = exporting ? allSlidePhotos[progress - 1] : [];

  return (
    <div>
      <button
        onClick={exportAll}
        disabled={exporting}
        className={`w-full border-[2px] border-[#444] px-6 py-4 text-sm tracking-wide font-mono transition-all ${
          exporting
            ? 'bg-[#121212] text-[#AAAAAA] cursor-wait'
            : 'bg-[#141414] text-[#e0e0e0] hover:bg-[#e0e0e0] hover:text-[#141414]'
        }`}
      >
        {exporting
          ? `> EXPORTING_ ${progress} / ${slides.length}`
          : `> EXPORT_ALL (${slides.length} SLIDES)`}
      </button>

      {currentExportSlide && (
        <div style={{ position: 'fixed', left: '-9999px', top: '-9999px' }}>
          <Stage ref={stageRef} width={W} height={H}>
            {currentExportSlide.type === 'cover' && (
              <CoverSlide photo={currentExportPhotos[0]} eventLabel={eventLabel} eventCode={eventCode} date={date} grayscale={currentExportSlide.grayscale} />
            )}
            {currentExportSlide.type === 'highlight' && (
              <HighlightSlide photo={currentExportPhotos[0]} eventCode={eventCode} slideNumber={progress} totalSlides={slides.length} grayscale={currentExportSlide.grayscale} />
            )}
            {(currentExportSlide.type === 'grid-2' || currentExportSlide.type === 'grid-3' || currentExportSlide.type === 'grid-4') && (
              <GridSlide photos={currentExportPhotos} gridType={currentExportSlide.type} eventCode={eventCode} slideNumber={progress} totalSlides={slides.length} grayscale={currentExportSlide.grayscale} />
            )}
            {currentExportSlide.type === 'recap' && (
              <RecapSlide eventLabel={eventLabel} eventCode={eventCode} recap={recap} date={date} />
            )}
            {currentExportSlide.type === 'closing' && <ClosingSlide />}
          </Stage>
        </div>
      )}
    </div>
  );
}
