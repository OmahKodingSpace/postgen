'use client';

import { Layer, Rect, Text, Line } from 'react-konva';
import { W, H, PAD, BORDER, FONT, WHITE, BLACK, GRAY } from '@/lib/canvas-utils';

interface Props {
  eventLabel: string;
  eventCode: string;
  recap: string;
  date: string;
}

export default function RecapSlide({ eventLabel, eventCode, recap, date }: Props) {
  return (
    <Layer>
      <Rect x={0} y={0} width={W} height={H} fill={BLACK} />

      {/* Outer border */}
      <Rect x={BORDER / 2} y={BORDER / 2} width={W - BORDER} height={H - BORDER} stroke={WHITE} strokeWidth={BORDER} />

      {/* Top bar */}
      <Rect x={BORDER} y={BORDER} width={W - BORDER * 2} height={60} fill={BLACK} />
      <Line points={[BORDER, 60 + BORDER, W - BORDER, 60 + BORDER]} stroke={WHITE} strokeWidth={3} />
      <Text x={PAD} y={BORDER + 18} text={`[${eventCode}] // RECAP`} fontSize={22} fontFamily={FONT} fill={GRAY} letterSpacing={3} />

      {/* Section label */}
      <Text x={PAD} y={140} text="RECAP_" fontSize={20} fontFamily={FONT} fill={GRAY} letterSpacing={4} />

      {/* Event name */}
      <Text
        x={PAD}
        y={180}
        width={W - PAD * 2}
        text={eventLabel}
        fontSize={72}
        fontFamily={FONT}
        fontStyle="800"
        fill={WHITE}
        lineHeight={1.1}
      />

      {/* Decorative line */}
      <Rect x={PAD} y={280} width={100} height={BORDER} fill={WHITE} />

      {/* Recap text — terminal style */}
      <Text
        x={PAD}
        y={320}
        width={W - PAD * 2}
        text={recap.split('\n').map(line => `> ${line}`).join('\n')}
        fontSize={28}
        fontFamily={FONT}
        fill={GRAY}
        lineHeight={1.8}
      />

      {/* Date */}
      {date && (
        <Text x={PAD} y={H - 160} text={date} fontSize={24} fontFamily={FONT} fontStyle="bold" fill={WHITE} letterSpacing={3} />
      )}

      {/* Bottom bar */}
      <Line points={[BORDER, H - 80, W - BORDER, H - 80]} stroke={WHITE} strokeWidth={3} />
      <Text x={PAD} y={H - 58} text="LEARN. SHARE. GROW_" fontSize={20} fontFamily={FONT} fontStyle="bold" fill={WHITE} letterSpacing={4} />
      <Text x={W - PAD - 180} y={H - 58} width={180} text="OMAH KODING" fontSize={20} fontFamily={FONT} fill={GRAY} letterSpacing={2} align="right" />
    </Layer>
  );
}
