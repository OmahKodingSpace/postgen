export const W = 1080;
export const H = 1080;
export const PAD = 72;
export const BORDER = 6;
export const FONT = 'JetBrains Mono';
export const WHITE = '#FFFFFF';
export const BLACK = '#000000';
export const GRAY = '#AAAAAA';
export const DARK = '#121212';

export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}
