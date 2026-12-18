import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Maximize2,
  Minimize2,
  X,
} from 'lucide-react';
import { GoogleSlidesModal } from './components/GoogleSlidesModal';
import { ScaledSlideFrame, SlideCanvas } from './components/SlideCanvas';
import { SLIDES_META } from './data/slidesData';

type ViewMode = 'deck' | 'grid';

export default function App() {
  const [currentSlide, setCurrentSlide] = useState<number>(1);
  const [viewMode, setViewMode] = useState<ViewMode>('deck');
  const [showNotes, setShowNotes] = useState<boolean>(false);
  const [isPresenting, setIsPresenting] = useState<boolean>(false);
  const [isGoogleSlidesOpen, setIsGoogleSlidesOpen] = useState<boolean>(false);
  const presenterRef = useRef<HTMLDivElement | null>(null);

  const totalSlides = SLIDES_META.length;

  const goToSlide = useCallback((num: number) => {
    setCurrentSlide(Math.max(1, Math.min(totalSlides, num)));
  }, [totalSlides]);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev < totalSlides ? prev + 1 : prev));
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev > 1 ? prev - 1 : prev));
  }, []);

  const startPresentation = async () => {
    setIsPresenting(true);
    try {
      if (presenterRef.current && presenterRef.current.requestFullscreen) {
        await presenterRef.current.requestFullscreen();
      }
    } catch {
      // Fullscreen may be restricted inside embedded sandboxes; overlay still functions cleanly
    }
  };

  const exitPresentation = async () => {
    setIsPresenting(false);
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore exit errors
    }
  };

  const handleExportPdf = () => {
    window.print();
  };

  useEffect(() => {
    const onFullscreenChange = () => {
      if (!document.fullscreenElement) {
        setIsPresenting(false);
      }
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isGoogleSlidesOpen) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      if (e.key === 'ArrowRight' || (isPresenting && e.key === ' ')) {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
      } else if (e.key === 'Escape' && isPresenting) {
        exitPresentation();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isGoogleSlidesOpen, isPresenting, nextSlide, prevSlide]);

  const activeMeta = SLIDES_META[currentSlide - 1];

  return (
    <>
      <div className="app-shell min-h-screen flex flex-col bg-[#F4F3EC] text-[#1E2623]">
        {/* Strict 3-Zone Top Bar Contract */}
        <header className="h-16 bg-white border-b border-[#143627]/12 px-6 lg:px-10 flex items-center justify-between gap-8 shrink-0">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setViewMode('deck');
              goToSlide(1);
            }}
            className="font-display text-lg font-bold tracking-tight text-[#143627] whitespace-nowrap shrink-0"
          >
            Urban Greening Projects
          </a>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav
            aria-label="Presentation views"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#45514C]"
          >
            <button
              type="button"
              onClick={() => setViewMode('deck')}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                viewMode === 'deck'
                  ? 'text-[#143627] border-[#1B6B46] font-semibold'
                  : 'border-transparent hover:text-[#143627]'
              }`}
            >
              Slide View
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                viewMode === 'grid'
                  ? 'text-[#143627] border-[#1B6B46] font-semibold'
                  : 'border-transparent hover:text-[#143627]'
              }`}
            >
              All Slides
            </button>
            <button
              type="button"
              onClick={startPresentation}
              className="py-1 border-b-2 border-transparent hover:text-[#143627] transition-colors whitespace-nowrap shrink-0"
            >
              Present
            </button>
            <button
              type="button"
              onClick={() => setIsGoogleSlidesOpen(true)}
              className="py-1 border-b-2 border-transparent hover:text-[#143627] transition-colors whitespace-nowrap shrink-0"
            >
              Google Slides
            </button>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={handleExportPdf}
              className="px-4 py-2 rounded-lg bg-[#143627] hover:bg-[#1B6B46] text-white text-xs font-semibold transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              Export 16:9 PDF
            </button>
          </div>
        </header>

        {/* Mobile Quick Actions */}
        <div className="flex md:hidden items-center justify-between gap-2 px-4 py-2 bg-white border-b border-[#143627]/10 overflow-x-auto">
          <button
            type="button"
            onClick={() => setViewMode('deck')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 ${
              viewMode === 'deck' ? 'bg-[#143627] text-white' : 'text-[#45514C]'
            }`}
          >
            Slide View
          </button>
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 ${
              viewMode === 'grid' ? 'bg-[#143627] text-white' : 'text-[#45514C]'
            }`}
          >
            All Slides
          </button>
          <button
            type="button"
            onClick={startPresentation}
            className="px-3 py-1.5 text-xs font-medium text-[#45514C] whitespace-nowrap shrink-0"
          >
            Present
          </button>
          <button
            type="button"
            onClick={() => setIsGoogleSlidesOpen(true)}
            className="px-3 py-1.5 text-xs font-medium text-[#45514C] whitespace-nowrap shrink-0"
          >
            Google Slides
          </button>
        </div>

        {/* Main Workspace */}
        {viewMode === 'deck' ? (
          <main className="flex-1 flex flex-col lg:flex-row min-h-0 max-w-[1600px] w-full mx-auto">
            {/* Left Vertical Slide Filmstrip */}
            <aside
              aria-label="Slide filmstrip"
              className="hidden lg:flex lg:w-64 xl:w-72 flex-col border-r border-[#143627]/12 bg-[#FAF9F5] p-4 gap-3 overflow-y-auto max-h-[calc(100vh-4rem)] shrink-0"
            >
              <div className="flex items-center justify-between px-1 pb-1 border-b border-[#143627]/10">
                <span className="text-xs font-semibold text-[#143627]">Slides</span>
                <span className="font-mono tabular-nums text-xs text-[#5C6862]">
                  {totalSlides} total
                </span>
              </div>
              {SLIDES_META.map((slide) => {
                const active = slide.id === currentSlide;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => goToSlide(slide.id)}
                    className={`group text-left rounded-xl p-2 transition-colors border ${
                      active
                        ? 'bg-white border-[#1B6B46] shadow-sm'
                        : 'bg-transparent border-transparent hover:bg-white/80 hover:border-[#143627]/15'
                    }`}
                  >
                    <div className="rounded-lg overflow-hidden border border-[#143627]/12 bg-white">
                      <ScaledSlideFrame slideNumber={slide.id} />
                    </div>
                    <div className="flex items-center gap-2 mt-2 px-0.5">
                      <span
                        className={`font-mono tabular-nums text-[11px] font-semibold ${
                          active ? 'text-[#1B6B46]' : 'text-[#5C6862]'
                        }`}
                      >
                        {String(slide.id).padStart(2, '0')}
                      </span>
                      <span
                        className={`text-xs truncate ${
                          active ? 'font-semibold text-[#143627]' : 'text-[#35403B]'
                        }`}
                      >
                        {slide.title}
                      </span>
                    </div>
                  </button>
                );
              })}
            </aside>

            {/* Center 16:9 Stage */}
            <section className="flex-1 flex flex-col justify-between p-4 sm:p-6 lg:p-8 min-w-0">
              <div className="flex-1 flex flex-col items-center justify-center">
                <div className="w-full max-w-[1080px] rounded-2xl overflow-hidden border border-[#143627]/15 shadow-lg bg-white">
                  <ScaledSlideFrame slideNumber={currentSlide} />
                </div>

                {/* Stage Controls */}
                <div className="w-full max-w-[1080px] mt-4 flex flex-wrap items-center justify-between gap-4 bg-white border border-[#143627]/12 rounded-xl px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={prevSlide}
                      disabled={currentSlide === 1}
                      aria-label="Previous slide"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#143627]/15 text-xs font-semibold text-[#143627] hover:bg-[#F4F3EC] disabled:opacity-40 transition-colors whitespace-nowrap shrink-0"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Prev
                    </button>
                    <span className="font-mono tabular-nums text-xs font-semibold text-[#143627] px-2">
                      {String(currentSlide).padStart(2, '0')} / {totalSlides}
                    </span>
                    <button
                      type="button"
                      onClick={nextSlide}
                      disabled={currentSlide === totalSlides}
                      aria-label="Next slide"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#143627]/15 text-xs font-semibold text-[#143627] hover:bg-[#F4F3EC] disabled:opacity-40 transition-colors whitespace-nowrap shrink-0"
                    >
                      Next
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="hidden sm:block text-xs text-[#45514C] truncate max-w-xs">
                    {activeMeta.title}
                  </p>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setShowNotes((v) => !v)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                        showNotes
                          ? 'bg-[#E8F3EC] border-[#1B6B46]/35 text-[#143627]'
                          : 'bg-white border-[#143627]/15 text-[#45514C] hover:text-[#143627]'
                      }`}
                    >
                      <FileText className="w-3.5 h-3.5" />
                      Speaker Notes
                    </button>
                    <button
                      type="button"
                      onClick={startPresentation}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1B6B46] hover:bg-[#143627] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      Fullscreen
                    </button>
                  </div>
                </div>

                {/* Collapsible Speaker Notes */}
                {showNotes && (
                  <div className="w-full max-w-[1080px] mt-3 bg-white border border-[#143627]/12 rounded-xl px-5 py-4">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-semibold text-[#1B6B46]">
                        Presenter Notes · Slide {currentSlide}
                      </span>
                      <button
                        type="button"
                        onClick={() => setShowNotes(false)}
                        aria-label="Close speaker notes"
                        className="text-[#5C6862] hover:text-[#143627]"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-sm text-[#35403B] leading-relaxed">
                      {activeMeta.speakerNotes}
                    </p>
                  </div>
                )}
              </div>
            </section>
          </main>
        ) : (
          /* Grid Overview of All 12 Slides */
          <main className="flex-1 max-w-[1440px] w-full mx-auto px-6 lg:px-10 py-8">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <h1 className="font-display text-2xl font-bold text-[#143627]">
                  Complete {totalSlides}-Slide Overview
                </h1>
                <p className="text-sm text-[#45514C] mt-0.5">
                  Select any slide to inspect it in full detail, present fullscreen, or export as a
                  16:9 PDF.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsGoogleSlidesOpen(true)}
                className="px-4 py-2 rounded-lg border border-[#143627]/25 bg-white hover:bg-[#FAF9F5] text-xs font-semibold text-[#143627] transition-colors whitespace-nowrap shrink-0"
              >
                Open in Google Slides
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {SLIDES_META.map((slide) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => {
                    goToSlide(slide.id);
                    setViewMode('deck');
                  }}
                  className={`group text-left bg-white rounded-xl p-3 border transition-all ${
                    slide.id === currentSlide
                      ? 'border-[#1B6B46] shadow-md'
                      : 'border-[#143627]/12 hover:border-[#1B6B46]/50 hover:shadow-sm'
                  }`}
                >
                  <div className="rounded-lg overflow-hidden border border-[#143627]/10">
                    <ScaledSlideFrame slideNumber={slide.id} />
                  </div>
                  <div className="flex items-center justify-between mt-3 px-1">
                    <span className="text-sm font-semibold text-[#143627] truncate pr-2">
                      {slide.title}
                    </span>
                    <span className="font-mono tabular-nums text-xs font-semibold text-[#1B6B46] shrink-0">
                      {String(slide.id).padStart(2, '0')} / {totalSlides}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </main>
        )}
      </div>

      {/* Fullscreen Presenter Overlay */}
      {isPresenting && (
        <div
          ref={presenterRef}
          className="fixed inset-0 z-50 bg-[#0D1A14] flex flex-col items-center justify-between p-3 sm:p-5 overflow-hidden"
        >
          <div className="w-full max-w-[1440px] flex-1 min-h-0 flex items-center justify-center">
            <ScaledSlideFrame slideNumber={currentSlide} fitParent />
          </div>

          <div className="mt-3 shrink-0 flex items-center gap-3 bg-[#143627]/90 border border-white/15 rounded-xl px-4 py-2 text-white">
            <button
              type="button"
              onClick={prevSlide}
              disabled={currentSlide === 1}
              className="px-3 py-1.5 rounded-lg hover:bg-white/10 disabled:opacity-40 text-xs font-semibold inline-flex items-center gap-1"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>
            <span className="font-mono tabular-nums text-xs px-2 text-[#A8DFBA]">
              {String(currentSlide).padStart(2, '0')} / {totalSlides}
            </span>
            <button
              type="button"
              onClick={nextSlide}
              disabled={currentSlide === totalSlides}
              className="px-3 py-1.5 rounded-lg hover:bg-white/10 disabled:opacity-40 text-xs font-semibold inline-flex items-center gap-1"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
            <span className="w-px h-4 bg-white/20 mx-1" />
            <button
              type="button"
              onClick={exitPresentation}
              className="px-3 py-1.5 rounded-lg hover:bg-white/10 text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <Minimize2 className="w-3.5 h-3.5" />
              Exit
            </button>
          </div>
        </div>
      )}

      {/* Google Slides Integration Modal */}
      <GoogleSlidesModal
        isOpen={isGoogleSlidesOpen}
        onClose={() => setIsGoogleSlidesOpen(false)}
      />

      {/* Print-Only Vector 16:9 PDF Export Deck (All 12 Slides) */}
      <div className="print-only-deck" aria-hidden="true">
        {SLIDES_META.map((slide) => (
          <div key={`print-${slide.id}`} className="print-slide-page">
            <SlideCanvas slideNumber={slide.id} />
          </div>
        ))}
      </div>
    </>
  );
}
