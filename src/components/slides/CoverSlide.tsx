'use client';

import { Layer, Rect, Text, Line, Group } from 'react-konva';
import { W, H, PAD, BORDER, FONT, WHITE, BLACK, GRAY } from '@/lib/canvas-utils';
import KonvaImage from '../KonvaImage';

interface Props {
  photo?: string;
  eventLabel: string;
  eventCode: string;
  date: string;
  grayscale?: boolean;
}

export default function CoverSlide({ photo, eventLabel, eventCode, date, grayscale = true }: Props) {
  return (
    <Layer>
      <Rect x={0} y={0} width={W} height={H} fill={BLACK} />

      {/* Full bleed photo with dark gradient overlay */}
      {photo && (
        <Group clipX={BORDER} clipY={BORDER} clipWidth={W - BORDER * 2} clipHeight={H - BORDER * 2}>
          <KonvaImage src={photo} x={0} y={0} width={W} height={H} filters={grayscale ? ['grayscale'] : []} />
          {/* Bottom gradient overlay for text readability */}
          <Rect x={0} y={H * 0.35} width={W} height={H * 0.65} fillLinearGradientStartPoint={{ x: 0, y: 0 }} fillLinearGradientEndPoint={{ x: 0, y: H * 0.65 }} fillLinearGradientColorStops={[0, 'rgba(0,0,0,0)', 0.4, 'rgba(0,0,0,0.7)', 1, 'rgba(0,0,0,0.95)']} />
        </Group>
      )}

      {/* Outer border */}
      <Rect x={BORDER / 2} y={BORDER / 2} width={W - BORDER} height={H - BORDER} stroke={WHITE} strokeWidth={BORDER} />

      {/* Top bar */}
      <Rect x={BORDER} y={BORDER} width={W - BORDER * 2} height={60} fill={BLACK} opacity={0.8} />
      <Line points={[BORDER, 60 + BORDER, W - BORDER, 60 + BORDER]} stroke={WHITE} strokeWidth={3} />
      <Text x={PAD} y={BORDER + 18} text={`[${eventCode}] // OMAH KODING`} fontSize={22} fontFamily={FONT} fill={GRAY} letterSpacing={3} />
      <Rect x={W - PAD - 10} y={BORDER + 25} width={10} height={10} fill={WHITE} />

      {/* Event title — positioned at bottom area */}
      <Text
        x={PAD}
        y={H - 340}
        width={W - PAD * 2}
        text={eventLabel}
        fontSize={eventLabel.length > 12 ? 96 : 120}
        fontFamily={FONT}
        fontStyle="800"
        fill={WHITE}
        lineHeight={1.05}
        letterSpacing={-2}
      />

      {/* Decorative line */}
      <Rect x={PAD} y={H - 200} width={140} height={BORDER} fill={WHITE} />

      {/* Date */}
      {date && (
        <Text x={PAD} y={H - 170} text={date} fontSize={24} fontFamily={FONT} fontStyle="bold" fill={WHITE} letterSpacing={3} />
      )}

      {/* Bottom bar */}
      <Line points={[BORDER, H - 80, W - BORDER, H - 80]} stroke={WHITE} strokeWidth={3} />
      <Text x={PAD} y={H - 58} text="LEARN. SHARE. GROW_" fontSize={20} fontFamily={FONT} fontStyle="bold" fill={WHITE} letterSpacing={4} />
      <Text x={W - PAD - 180} y={H - 58} width={180} text="OMAH KODING" fontSize={20} fontFamily={FONT} fill={GRAY} letterSpacing={2} align="right" />
    </Layer>
  );
}
