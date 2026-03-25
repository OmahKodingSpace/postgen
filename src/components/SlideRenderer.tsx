'use client';

import { forwardRef } from 'react';
import { Stage } from 'react-konva';
import type Konva from 'konva';
import { W } from '@/lib/canvas-utils';
import type { CarouselSlide } from '@/lib/templates';
import CoverSlide from './slides/CoverSlide';
import HighlightSlide from './slides/HighlightSlide';
import GridSlide from './slides/GridSlide';
import RecapSlide from './slides/RecapSlide';
import ClosingSlide from './slides/ClosingSlide';

interface Props {
  slide: CarouselSlide;
  photos: string[];
  slideIndex: number;
  totalSlides: number;
  eventLabel: string;
  eventCode: string;
  date: string;
  recap: string;
  previewSize?: number;
}

const SlideRenderer = forwardRef<Konva.Stage, Props>(function SlideRenderer(
  { slide, photos, slideIndex, totalSlides, eventLabel, eventCode, date, recap, previewSize = 400 },
  ref
) {
  const scale = previewSize / W;
  const gs = slide.grayscale;

  function renderSlideContent() {
    switch (slide.type) {
      case 'cover':
        return <CoverSlide photo={photos[0]} eventLabel={eventLabel} eventCode={eventCode} date={date} grayscale={gs} />;
      case 'highlight':
        return <HighlightSlide photo={photos[0]} eventCode={eventCode} slideNumber={slideIndex + 1} totalSlides={totalSlides} grayscale={gs} />;
      case 'grid-2':
      case 'grid-3':
      case 'grid-4':
        return <GridSlide photos={photos} gridType={slide.type} eventCode={eventCode} slideNumber={slideIndex + 1} totalSlides={totalSlides} grayscale={gs} />;
      case 'recap':
        return <RecapSlide eventLabel={eventLabel} eventCode={eventCode} recap={recap} date={date} />;
      case 'closing':
        return <ClosingSlide />;
      default:
        return null;
    }
  }

  return (
    <Stage ref={ref} width={previewSize} height={previewSize} scaleX={scale} scaleY={scale}>
      {renderSlideContent()}
    </Stage>
  );
});

export default SlideRenderer;
