'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense, useRef, useState, useCallback, useMemo } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import type Konva from 'konva';
import {
  getEventConfig, autoGenerateSlides, generateCaption, resolveSlidePhotos, SLIDE_PHOTO_COUNT, totalPhotosUsed,
  type EventType, type CarouselSlide, type SlideType,
} from '@/lib/templates';
import { useDebounce } from '@/lib/use-debounce';
import PhotoUploader from '@/components/PhotoUploader';
import PhotoPool from '@/components/PhotoPool';
import SlideStrip from '@/components/SlideStrip';
import EventForm from '@/components/EventForm';
import SlideControls from '@/components/SlideControls';

const SlideRenderer = dynamic(() => import('@/components/SlideRenderer'), { ssr: false });
const ExportCarousel = dynamic(() => import('@/components/ExportCarousel'), { ssr: false });

function EditorContent() {
  const searchParams = useSearchParams();
  const eventType = (searchParams.get('event') ?? 'custom') as EventType;
  const config = getEventConfig(eventType);

  const [photos, setPhotos] = useState<string[]>([]);
  const [slides, setSlides] = useState<CarouselSlide[]>([]);
  const [activeSlide, setActiveSlide] = useState(0);
  const [captionCopied, setCaptionCopied] = useState(false);
  const stageRef = useRef<Konva.Stage>(null);

  const [eventData, setEventData] = useState({
    eventType,
    eventLabel: config.label,
    eventCode: config.code,
    date: '',
    recap: config.defaultRecap,
    tags: ['#omahkoding', '#semarang', `#${eventType}`],
  });

  // Resolve which photos each slide gets
  const slidePhotos = resolveSlidePhotos(photos, slides);

  const handlePhotosAdded = useCallback((newPhotos: string[]) => {
    const allPhotos = [...photos, ...newPhotos];
    setPhotos(allPhotos);
    const generated = autoGenerateSlides(allPhotos.length);
    setSlides(generated);
    setActiveSlide(0);
  }, [photos]);

  const handleClearPhotos = useCallback(() => {
    setPhotos([]);
    setSlides([]);
    setActiveSlide(0);
  }, []);

  const handlePhotoReorder = useCallback((newPhotos: string[]) => {
    setPhotos(newPhotos);
  }, []);

  const handlePhotoRemove = useCallback((index: number) => {
    const next = photos.filter((_, i) => i !== index);
    setPhotos(next);
    // Regenerate slides if we now have fewer photos than slides need
    if (totalPhotosUsed(slides) > next.length) {
      setSlides(autoGenerateSlides(next.length));
      setActiveSlide(0);
    }
  }, [photos, slides]);

  const handleSlideUpdate = useCallback((updated: CarouselSlide) => {
    setSlides(prev => prev.map(s => s.id === updated.id ? updated : s));
  }, []);

  const handleMoveSlide = useCallback((from: number, to: number) => {
    if (to < 0 || to >= slides.length) return;
    const next = [...slides];
    [next[from], next[to]] = [next[to], next[from]];
    setSlides(next);
    setActiveSlide(to);
  }, [slides]);

  const handleRemoveSlide = useCallback((index: number) => {
    const next = slides.filter((_, i) => i !== index);
    setSlides(next);
    if (activeSlide >= next.length) setActiveSlide(Math.max(0, next.length - 1));
  }, [slides, activeSlide]);

  const handleAddSlide = useCallback((type: SlideType) => {
    const insertAt = slides.length > 0 ? slides.length - 1 : 0; // before closing
    const newSlide: CarouselSlide = { id: crypto.randomUUID(), type, grayscale: true };
    const next = [...slides];
    next.splice(insertAt, 0, newSlide);
    setSlides(next.slice(0, 10));
    setActiveSlide(insertAt);
  }, [slides]);

  const handleCopyCaption = useCallback(async () => {
    const caption = generateCaption(eventData.eventLabel, eventData.date, eventData.recap, eventData.tags);
    await navigator.clipboard.writeText(caption);
    setCaptionCopied(true);
    setTimeout(() => setCaptionCopied(false), 2000);
  }, [eventData]);

  const currentSlide = slides[activeSlide];
  const currentPhotos = slidePhotos[activeSlide] ?? [];

  // Debounce text data so the canvas doesn't re-render on every keystroke
  const debouncedEventData = useDebounce(eventData, 300);

  // Calculate how many photos are used by slides before the active one
  const photosUsedBefore = slides.slice(0, activeSlide).reduce((sum, s) => sum + SLIDE_PHOTO_COUNT[s.type], 0);
  const unusedPhotos = photos.length - totalPhotosUsed(slides);

  return (
    <div className="min-h-screen">
      {/* Nav */}
      <nav className="border-b-[3px] border-[#444] px-6 lg:px-12 py-4 flex items-center justify-between">
        <Link href="/" className="text-sm font-bold tracking-wide hover:text-[#AAAAAA] transition-colors">
          &larr; OK_POSTGEN
        </Link>
        <span className="text-xs tracking-wide text-[#AAAAAA]">
          [{eventData.eventCode}] {eventData.eventLabel}
        </span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Preview + Slides */}
        <div className="lg:col-span-7 border-r-0 lg:border-r-[3px] border-[#444]">
          {/* Photo upload */}
          <div className="p-6 border-b-[3px] border-[#444]">
            <div className="flex items-center justify-between mb-4">
              <p className="text-xs tracking-[0.3em] text-[#AAAAAA]">PHOTOS</p>
              {photos.length > 0 && (
                <button onClick={handleClearPhotos} className="text-xs tracking-wide text-[#AAAAAA] hover:text-[#e0e0e0] transition-colors">
                  CLEAR_ALL
                </button>
              )}
            </div>
            <PhotoUploader onPhotosAdded={handlePhotosAdded} photoCount={photos.length} />
          </div>

          {/* Global photo order */}
          {photos.length > 0 && (
            <div className="p-6 border-b-[3px] border-[#444]">
              <PhotoPool photos={photos} onReorder={handlePhotoReorder} onRemove={handlePhotoRemove} />
              {unusedPhotos > 0 && (
                <p className="text-xs text-[#666] mt-2">
                  {unusedPhotos} photo{unusedPhotos !== 1 ? 's' : ''} not used by current slides — add more slides or change layouts
                </p>
              )}
            </div>
          )}

          {/* Slide strip */}
          {slides.length > 0 && (
            <div className="p-6 border-b-[3px] border-[#444]">
              <div className="flex items-center justify-between mb-4">
                <p className="text-xs tracking-[0.3em] text-[#AAAAAA]">
                  SLIDES ({slides.length} / 10)
                </p>
                {slides.length < 10 && (
                  <div className="flex gap-0">
                    {photos.length > totalPhotosUsed(slides) && (
                      <button
                        onClick={() => handleAddSlide('highlight')}
                        className="text-xs tracking-wide text-[#AAAAAA] hover:text-[#e0e0e0] transition-colors border-[2px] border-[#444]/40 px-2 py-1 hover:border-[#444]"
                      >
                        + PHOTO_SLIDE
                      </button>
                    )}
                    <button
                      onClick={() => handleAddSlide('recap')}
                      className="text-xs tracking-wide text-[#AAAAAA] hover:text-[#e0e0e0] transition-colors border-[2px] border-[#444]/40 px-2 py-1 hover:border-[#444] ml-1"
                    >
                      + TEXT_SLIDE
                    </button>
                  </div>
                )}
              </div>
              <SlideStrip
                slides={slides}
                activeIndex={activeSlide}
                onSelect={setActiveSlide}
                onMoveSlide={handleMoveSlide}
                onRemoveSlide={handleRemoveSlide}
              />
            </div>
          )}

          {/* Canvas preview */}
          <div className="p-6">
            {currentSlide ? (
              <div className="max-w-[540px] mx-auto space-y-4">
                <div className="border-[2px] border-[#444]">
                  <div className="px-4 py-2 border-b-[3px] border-[#444] flex items-center justify-between">
                    <span className="text-xs tracking-[0.3em] text-[#AAAAAA]">
                      SLIDE {String(activeSlide + 1).padStart(2, '0')} — {currentSlide.type.toUpperCase()}
                    </span>
                    <span className="text-xs text-[#AAAAAA]">1080 x 1080</span>
                  </div>
                  <SlideRenderer
                    ref={stageRef}
                    slide={currentSlide}
                    photos={currentPhotos}
                    slideIndex={activeSlide}
                    totalSlides={slides.length}
                    eventLabel={debouncedEventData.eventLabel}
                    eventCode={debouncedEventData.eventCode}
                    date={debouncedEventData.date}
                    recap={debouncedEventData.recap}
                    previewSize={534}
                  />
                </div>

                {/* Slide nav */}
                <div className="grid grid-cols-2 gap-0">
                  <button
                    onClick={() => setActiveSlide(Math.max(0, activeSlide - 1))}
                    disabled={activeSlide === 0}
                    className="border-[2px] border-[#444] px-4 py-3 text-xs tracking-wide hover:bg-[#e0e0e0] hover:text-[#141414] transition-all disabled:text-[#333] disabled:hover:bg-black"
                  >
                    &larr; PREV
                  </button>
                  <button
                    onClick={() => setActiveSlide(Math.min(slides.length - 1, activeSlide + 1))}
                    disabled={activeSlide === slides.length - 1}
                    className="border-[2px] border-[#444] -ml-[2px] px-4 py-3 text-xs tracking-wide hover:bg-[#e0e0e0] hover:text-[#141414] transition-all disabled:text-[#333] disabled:hover:bg-black"
                  >
                    NEXT &rarr;
                  </button>
                </div>

                {/* Per-slide controls */}
                <SlideControls
                  slide={currentSlide}
                  totalPhotos={photos.length}
                  photosUsedBefore={photosUsedBefore}
                  onChange={handleSlideUpdate}
                />
              </div>
            ) : (
              <div className="max-w-[540px] mx-auto border-[2px] border-[#444]/20 p-16 text-center">
                <p className="text-sm tracking-wide text-[#AAAAAA] mb-2">&gt; NO_SLIDES_YET</p>
                <p className="text-xs text-[#666]">Upload photos to generate your carousel</p>
              </div>
            )}
          </div>
        </div>

        {/* Right: Form + Export */}
        <div className="lg:col-span-5 bg-[#121212]">
          <div className="p-6 border-b-[3px] border-[#444]">
            <p className="text-xs tracking-[0.3em] text-[#AAAAAA] mb-6">EVENT_DETAILS</p>
            <EventForm data={eventData} onChange={setEventData} />
          </div>

          {/* Export */}
          {slides.length > 0 && (
            <div className="p-6 space-y-3">
              <p className="text-xs tracking-[0.3em] text-[#AAAAAA] mb-4">EXPORT</p>
              <ExportCarousel
                slides={slides}
                photos={photos}
                eventLabel={eventData.eventLabel}
                eventCode={eventData.eventCode}
                date={eventData.date}
                recap={eventData.recap}
                tags={eventData.tags}
              />
              <button
                onClick={handleCopyCaption}
                className="w-full border-[2px] border-[#444] bg-[#141414] text-[#e0e0e0] px-6 py-4 text-sm tracking-wide font-mono hover:bg-[#e0e0e0] hover:text-[#141414] transition-all"
              >
                {captionCopied ? '> COPIED_' : '> COPY_CAPTION'}
              </button>

              {/* Caption preview */}
              <div className="border-[2px] border-[#444]">
                <div className="px-4 py-2 border-b-[3px] border-[#444]">
                  <span className="text-xs tracking-[0.3em] text-[#AAAAAA]">CAPTION_PREVIEW</span>
                </div>
                <pre className="p-4 text-xs text-[#AAAAAA] whitespace-pre-wrap font-mono leading-relaxed">
                  {generateCaption(eventData.eventLabel, eventData.date, eventData.recap, eventData.tags)}
                </pre>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function EditorPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <span className="text-xs tracking-wide text-[#AAAAAA]">LOADING_EDITOR...</span>
      </div>
    }>
      <EditorContent />
    </Suspense>
  );
}
