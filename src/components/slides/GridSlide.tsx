'use client';

import { Layer, Rect, Text, Line, Group } from 'react-konva';
import { W, H, PAD, BORDER, FONT, WHITE, BLACK, GRAY } from '@/lib/canvas-utils';
import KonvaImage from '../KonvaImage';

interface Props {
  photos: string[];
  gridType: 'grid-2' | 'grid-3' | 'grid-4';
  eventCode: string;
  slideNumber: number;
  totalSlides: number;
  grayscale?: boolean;
}

interface CellRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

function getGridCells(type: string): CellRect[] {
  const pad = BORDER;
  const inner = W - pad * 2;
  const half = inner / 2;
  const top = pad;
  const barH = 80;
  const contentH = H - pad * 2 - barH;

  switch (type) {
    case 'grid-2':
      return [
        { x: pad, y: top, w: half - pad / 2, h: contentH },
        { x: pad + half + pad / 2, y: top, w: half - pad / 2, h: contentH },
      ];
    case 'grid-3':
      return [
        { x: pad, y: top, w: half - pad / 2, h: contentH },
        { x: pad + half + pad / 2, y: top, w: half - pad / 2, h: contentH / 2 - pad / 2 },
        { x: pad + half + pad / 2, y: top + contentH / 2 + pad / 2, w: half - pad / 2, h: contentH / 2 - pad / 2 },
      ];
    case 'grid-4':
    default:
      return [
        { x: pad, y: top, w: half - pad / 2, h: contentH / 2 - pad / 2 },
        { x: pad + half + pad / 2, y: top, w: half - pad / 2, h: contentH / 2 - pad / 2 },
        { x: pad, y: top + contentH / 2 + pad / 2, w: half - pad / 2, h: contentH / 2 - pad / 2 },
        { x: pad + half + pad / 2, y: top + contentH / 2 + pad / 2, w: half - pad / 2, h: contentH / 2 - pad / 2 },
      ];
  }
}

export default function GridSlide({ photos, gridType, eventCode, slideNumber, totalSlides, grayscale = true }: Props) {
  const cells = getGridCells(gridType);

  return (
    <Layer>
      <Rect x={0} y={0} width={W} height={H} fill={BLACK} />

      {/* Photo grid */}
      {cells.map((cell, i) => (
        <Group key={i} clipX={cell.x} clipY={cell.y} clipWidth={cell.w} clipHeight={cell.h}>
          {photos[i] ? (
            <KonvaImage src={photos[i]} x={cell.x} y={cell.y} width={cell.w} height={cell.h} filters={grayscale ? ['grayscale'] : []} />
          ) : (
            <Rect x={cell.x} y={cell.y} width={cell.w} height={cell.h} fill="#1a1a1a" />
          )}
          <Rect x={cell.x} y={cell.y} width={cell.w} height={cell.h} stroke={WHITE} strokeWidth={3} />
        </Group>
      ))}

      {/* Outer border */}
      <Rect x={BORDER / 2} y={BORDER / 2} width={W - BORDER} height={H - BORDER} stroke={WHITE} strokeWidth={BORDER} />

      {/* Bottom bar — consistent 80px */}
      <Rect x={BORDER} y={H - 80} width={W - BORDER * 2} height={80 - BORDER} fill={BLACK} />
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
