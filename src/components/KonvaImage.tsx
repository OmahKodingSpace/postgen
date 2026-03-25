'use client';

import { useEffect, useRef, useState, useMemo } from 'react';
import { Image as KImage, Group, Rect } from 'react-konva';
import Konva from 'konva';

interface Props {
  src: string;
  x: number;
  y: number;
  width: number;
  height: number;
  filters?: string[];
}

export default function KonvaImage({ src, x, y, width, height, filters = [] }: Props) {
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const imageRef = useRef<Konva.Image>(null);
  const isGrayscale = filters.includes('grayscale');

  // Load image — only when src changes
  useEffect(() => {
    const img = new window.Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => setImage(img);
    img.src = src;
  }, [src]);

  // Apply or remove filters — keyed on image + isGrayscale
  useEffect(() => {
    const node = imageRef.current;
    if (!node || !image) return;

    if (isGrayscale) {
      node.filters([Konva.Filters.Grayscale, Konva.Filters.Contrast]);
      node.contrast(10);
    } else {
      node.filters([]);
    }
    node.cache();
    node.getLayer()?.batchDraw();
  }, [image, isGrayscale]);

  // Compute cover-fit dimensions — memoized
  const { drawX, drawY, drawW, drawH } = useMemo(() => {
    if (!image) return { drawX: x, drawY: y, drawW: width, drawH: height };
    const imgRatio = image.width / image.height;
    const cellRatio = width / height;

    if (imgRatio > cellRatio) {
      const dH = height;
      const dW = height * imgRatio;
      return { drawX: x - (dW - width) / 2, drawY: y, drawW: dW, drawH: dH };
    } else {
      const dW = width;
      const dH = width / imgRatio;
      return { drawX: x, drawY: y - (dH - height) / 2, drawW: dW, drawH: dH };
    }
  }, [image, x, y, width, height]);

  if (!image) {
    return (
      <Group>
        <Rect x={x} y={y} width={width} height={height} fill="#1a1a1a" />
      </Group>
    );
  }

  return (
    <KImage
      ref={imageRef}
      image={image}
      x={drawX}
      y={drawY}
      width={drawW}
      height={drawH}
    />
  );
}
