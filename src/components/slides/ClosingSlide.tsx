'use client';

import { Layer, Rect, Text, Line } from 'react-konva';
import { W, H, PAD, BORDER, FONT, WHITE, BLACK, GRAY } from '@/lib/canvas-utils';

export default function ClosingSlide() {
  return (
    <Layer>
      <Rect x={0} y={0} width={W} height={H} fill={BLACK} />

      {/* Outer border */}
      <Rect x={BORDER / 2} y={BORDER / 2} width={W - BORDER} height={H - BORDER} stroke={WHITE} strokeWidth={BORDER} />

      {/* Large OK outline text — background watermark */}
      <Text
        x={0}
        y={60}
        width={W}
        text="OK"
        fontSize={420}
        fontFamily={FONT}
        fontStyle="bold"
        fill="transparent"
        stroke="#888888"
        strokeWidth={6}
        align="center"
      />

      {/* Main tagline */}
      <Text
        x={PAD}
        y={440}
        width={W - PAD * 2}
        text={"LEARN.\nSHARE.\nGROW_"}
        fontSize={96}
        fontFamily={FONT}
        fontStyle="800"
        fill={WHITE}
        lineHeight={1.15}
      />

      {/* Contact info */}
      <Rect x={PAD} y={H - 230} width={W - PAD * 2} height={3} fill={WHITE} />
      <Text x={PAD} y={H - 210} text="> omahkodingspace@gmail.com" fontSize={22} fontFamily={FONT} fill={GRAY} letterSpacing={1} />
      <Text x={PAD} y={H - 178} text="> @omahkodingspace" fontSize={22} fontFamily={FONT} fill={GRAY} letterSpacing={1} />
      <Text x={PAD} y={H - 146} text="> Semarang, Jawa Tengah" fontSize={22} fontFamily={FONT} fill={GRAY} letterSpacing={1} />

      {/* Bottom bar */}
      <Line points={[BORDER, H - 80, W - BORDER, H - 80]} stroke={WHITE} strokeWidth={3} />
      <Text x={PAD} y={H - 58} text="LEARN. SHARE. GROW_" fontSize={20} fontFamily={FONT} fontStyle="bold" fill={WHITE} letterSpacing={4} />
      <Text x={W - PAD - 200} y={H - 58} width={200} text="OMAH KODING" fontSize={20} fontFamily={FONT} fill={GRAY} letterSpacing={2} align="right" />
    </Layer>
  );
}
