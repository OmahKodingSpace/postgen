'use client';

import { Layer, Rect, Text, Line } from 'react-konva';
import { W, H, PAD, BORDER, FONT, WHITE, BLACK, GRAY } from '@/lib/canvas-utils';
import KonvaImage from '../KonvaImage';

interface Props {
  photo?: string;
  eventCode: string;
  slideNumber: number;
  totalSlides: number;
  grayscale?: boolean;
}

export default function HighlightSlide({ photo, eventCode, slideNumber, totalSlides, grayscale = true }: Props) {
  return (
    <Layer>
      <Rect x={0} y={0} width={W} height={H} fill={BLACK} />

      {/* Full bleed photo */}
      {photo && (
        <KonvaImage src={photo} x={BORDER} y={BORDER} width={W - BORDER * 2} height={H - BORDER * 2} filters={grayscale ? ['grayscale'] : []} />
      )}

      {/* Outer border */}
      <Rect x={BORDER / 2} y={BORDER / 2} width={W - BORDER} height={H - BORDER} stroke={WHITE} strokeWidth={BORDER} />

      {/* Bottom bar — consistent 80px */}
      <Rect x={BORDER} y={H - 80} width={W - BORDER * 2} height={80 - BORDER} fill={BLACK} opacity={0.9} />
      <Line points={[BORDER, H - 80, W - BORDER, H - 80]} stroke={WHITE} strokeWidth={3} />
      <Text x={PAD} y={H - 58} text={`[${eventCode}]`} fontSize={20} fontFamily={FONT} fill={GRAY} letterSpacing={3} />
      <Text
        x={W - PAD - 160}
        y={H - 58}
        width={160}
        text={`${String(slideNumber).padStart(2, '0')} / ${String(totalSlides).padStart(2, '0')}`}
        fontSize={20}
        fontFamily={FONT}
        fill={GRAY}
        letterSpacing={2}
        align="right"
      />
    </Layer>
  );
}
