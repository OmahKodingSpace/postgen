export type EventType = 'ngoprek' | 'sharing' | 'mastermind' | 'work' | 'sport' | 'makan' | 'games' | 'custom';

export interface EventConfig {
  type: EventType;
  label: string;
  code: string;
  description: string;
  defaultRecap: string;
}

export const eventTypes: EventConfig[] = [
  { type: 'ngoprek', label: 'NGOPREK', code: 'EVT_001', description: 'Tinkering & hacking session', defaultRecap: 'We tinkered together. New tools explored, things built, lessons learned.' },
  { type: 'sharing', label: 'SHARING', code: 'EVT_002', description: 'Knowledge sharing session', defaultRecap: 'We shared what we know. Everyone taught, everyone learned.' },
  { type: 'mastermind', label: 'MASTERMIND', code: 'EVT_003', description: 'Strategic roundtable', defaultRecap: 'We solved problems together. Challenges discussed, plans made.' },
  { type: 'work', label: 'WORK', code: 'EVT_004', description: 'Focused building session', defaultRecap: 'We built side by side. Focused time, real things shipped.' },
  { type: 'sport', label: 'SPORT', code: 'EVT_005', description: 'Team sport day', defaultRecap: 'We stayed active together. Healthy body, sharper mind.' },
  { type: 'makan', label: 'MAKAN MAKAN', code: 'EVT_006', description: 'Team meals', defaultRecap: 'We ate together. Good food, good conversations, great vibes.' },
  { type: 'games', label: 'GAMES', code: 'EVT_007', description: 'Game session', defaultRecap: 'We played together. Fun times, strong bonds.' },
  { type: 'custom', label: 'CUSTOM', code: 'EVT_000', description: 'Custom event', defaultRecap: 'We came together. Another great moment at Omah Koding.' },
];

export function getEventConfig(type: EventType): EventConfig {
  return eventTypes.find(e => e.type === type) ?? eventTypes[eventTypes.length - 1];
}

export type SlideType = 'cover' | 'highlight' | 'grid-2' | 'grid-3' | 'grid-4' | 'recap' | 'closing';

export const SLIDE_PHOTO_COUNT: Record<SlideType, number> = {
  'cover': 1,
  'highlight': 1,
  'grid-2': 2,
  'grid-3': 3,
  'grid-4': 4,
  'recap': 0,
  'closing': 0,
};

export interface CarouselSlide {
  id: string;
  type: SlideType;
  grayscale: boolean;
}

/** Given an ordered photo pool and ordered slides, compute which photos each slide gets */
export function resolveSlidePhotos(photos: string[], slides: CarouselSlide[]): string[][] {
  const result: string[][] = [];
  let cursor = 0;
  for (const slide of slides) {
    const count = SLIDE_PHOTO_COUNT[slide.type];
    result.push(photos.slice(cursor, cursor + count));
    cursor += count;
  }
  return result;
}

/** Count how many photos the slides consume total */
export function totalPhotosUsed(slides: CarouselSlide[]): number {
  return slides.reduce((sum, s) => sum + SLIDE_PHOTO_COUNT[s.type], 0);
}

export function generateCaption(eventLabel: string, date: string, recap: string, tags: string[]): string {
  return `${eventLabel} — ${date}\n\n${recap}\n\n—\nLEARN. SHARE. GROW.\nOmah Koding\n\n${tags.join(' ')}`;
}

export function autoGenerateSlides(photoCount: number): CarouselSlide[] {
  const slides: CarouselSlide[] = [];
  let remaining = photoCount;

  if (remaining <= 0) {
    slides.push({ id: crypto.randomUUID(), type: 'recap', grayscale: true });
    slides.push({ id: crypto.randomUUID(), type: 'closing', grayscale: true });
    return slides;
  }

  // Cover
  slides.push({ id: crypto.randomUUID(), type: 'cover', grayscale: true });
  remaining -= 1;

  // Highlight
  if (remaining > 0) {
    slides.push({ id: crypto.randomUUID(), type: 'highlight', grayscale: true });
    remaining -= 1;
  }

  // Fill with grids
  while (remaining > 0 && slides.length < 8) {
    if (remaining >= 4) {
      slides.push({ id: crypto.randomUUID(), type: 'grid-4', grayscale: true });
      remaining -= 4;
    } else if (remaining === 3) {
      slides.push({ id: crypto.randomUUID(), type: 'grid-3', grayscale: true });
      remaining -= 3;
    } else if (remaining === 2) {
      slides.push({ id: crypto.randomUUID(), type: 'grid-2', grayscale: true });
      remaining -= 2;
    } else {
      slides.push({ id: crypto.randomUUID(), type: 'highlight', grayscale: true });
      remaining -= 1;
    }
  }

  slides.push({ id: crypto.randomUUID(), type: 'recap', grayscale: true });
  slides.push({ id: crypto.randomUUID(), type: 'closing', grayscale: true });

  return slides.slice(0, 10);
}
