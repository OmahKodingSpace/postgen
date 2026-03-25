export const FONT_FAMILY = 'JetBrains Mono';
export const FONT_URL = 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700;800&display=swap';

export async function loadFont(): Promise<void> {
  if (typeof document === 'undefined') return;

  const existing = document.querySelector(`link[href="${FONT_URL}"]`);
  if (existing) return;

  return new Promise((resolve) => {
    const link = document.createElement('link');
    link.href = FONT_URL;
    link.rel = 'stylesheet';
    link.onload = () => {
      document.fonts.ready.then(() => resolve());
    };
    document.head.appendChild(link);
  });
}
