import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Maximize2, Minimize2, X, ChevronLeft, ChevronRight, LayoutGrid } from 'lucide-react';

/**
 * Custom White/Cyan Blueprint Wireframe Background Art for each card ID
 * so every card in Stage 1 visually communicates its engineering/software subject
 * without looking like an empty box.
 */
function CardBlueprintWatermark({ id }) {
  switch (id) {
    case 'water-supply-network':
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full stroke-sky-300 fill-none" strokeWidth="1.2">
          <rect x="20" y="70" width="28" height="28" strokeWidth="1.5" />
          <line x1="48" y1="84" x2="95" y2="45" />
          <line x1="48" y1="84" x2="95" y2="125" />
          <polygon points="95,45 195,40 275,60 275,130 195,140 95,125" strokeDasharray="4 3" />
          <line x1="195" y1="40" x2="195" y2="140" />
          {[
            [95, 45],
            [195, 40],
            [275, 60],
            [95, 125],
            [195, 140],
            [275, 130],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="5" className="fill-sky-400/30" />
          ))}
        </svg>
      );

    case 'sewerage-drainage':
      return (
        <svg viewBox="0 0 420 140" className="w-full h-full stroke-sky-300 fill-none" strokeWidth="1.2">
          <polyline points="20,30 130,45 250,62 390,82" strokeDasharray="5 3" />
          <polygon points="20,65 390,115 390,126 20,76" className="fill-sky-400/15" />
          {[40, 140, 250, 360].map((x, i) => (
            <line key={i} x1={x} y1={32 + i * 14} x2={x} y2={78 + i * 12} strokeWidth="2" />
          ))}
        </svg>
      );

    case 'water-reservoir':
      return (
        <svg viewBox="0 0 320 160" className="w-full h-full stroke-sky-300 fill-none" strokeWidth="1.3">
          <rect x="75" y="30" width="170" height="95" strokeWidth="2" />
          <line x1="75" y1="62" x2="245" y2="62" strokeDasharray="4 3" />
          <rect x="77" y="62" width="166" height="61" className="fill-sky-400/15 stroke-none" />
          <polyline points="25,45 95,45 95,62" />
          <polyline points="225,105 225,125 295,125" />
        </svg>
      );

    case 'artesian-well':
      return (
        <svg viewBox="0 0 320 160" className="w-full h-full stroke-sky-300 fill-none" strokeWidth="1.2">
          <line x1="15" y1="45" x2="305" y2="45" strokeDasharray="4 4" />
          <path d="M 15,45 Q 135,45 160,98 Q 185,45 305,45" strokeWidth="1.8" />
          <rect x="148" y="15" width="24" height="130" className="fill-sky-400/15" />
          <line x1="160" y1="15" x2="160" y2="115" strokeWidth="2.5" />
        </svg>
      );

    case 'avant-metre':
      return (
        <svg viewBox="0 0 420 140" className="w-full h-full stroke-sky-300 fill-none" strokeWidth="1.2">
          <line x1="30" y1="28" x2="240" y2="28" />
          <rect x="85" y="28" width="100" height="85" className="fill-sky-400/10" />
          <circle cx="135" cy="84" r="18" className="fill-sky-400/20" strokeWidth="2" />
          <rect x="265" y="30" width="125" height="80" strokeDasharray="3 3" />
          <line x1="275" y1="52" x2="375" y2="52" />
          <line x1="275" y1="72" x2="355" y2="72" />
          <line x1="275" y1="92" x2="365" y2="92" />
        </svg>
      );

    case 'waterfit':
      return (
        <svg viewBox="0 0 300 220" className="w-full h-full stroke-sky-300 fill-none" strokeWidth="1.2">
          <polygon points="150,30 215,68 215,142 150,180 85,142 85,68" className="fill-sky-400/10" strokeWidth="1.6" />
          <circle cx="150" cy="105" r="34" strokeDasharray="4 3" />
          <polyline points="35,195 95,175 145,190 205,160 265,180" strokeWidth="1.5" />
        </svg>
      );

    case 'nfc-business-card':
      return (
        <svg viewBox="0 0 320 150" className="w-full h-full stroke-sky-300 fill-none" strokeWidth="1.3">
          <circle cx="160" cy="75" r="22" className="fill-sky-400/15" />
          <circle cx="160" cy="75" r="42" strokeDasharray="5 4" />
          <circle cx="160" cy="75" r="64" strokeDasharray="2 5" />
          <rect x="144" y="63" width="32" height="24" rx="3" />
        </svg>
      );

    case 'management-erps':
      return (
        <svg viewBox="0 0 320 150" className="w-full h-full stroke-sky-300 fill-none" strokeWidth="1.2">
          <rect x="35" y="30" width="70" height="40" rx="4" className="fill-sky-400/10" />
          <rect x="135" y="55" width="70" height="40" rx="4" className="fill-sky-400/15" />
          <rect x="225" y="25" width="65" height="40" rx="4" className="fill-sky-400/10" />
          <line x1="105" y1="50" x2="135" y2="75" />
          <line x1="205" y1="75" x2="225" y2="45" />
        </svg>
      );

    case 'bernoulli-club-presidency':
      return (
        <svg viewBox="0 0 420 140" className="w-full h-full stroke-sky-300 fill-none" strokeWidth="1.2">
          <circle cx="210" cy="70" r="48" strokeDasharray="4 4" />
          {Array.from({ length: 14 }).map((_, i) => {
            const angle = (i * 2 * Math.PI) / 14;
            const cx = 210 + Math.cos(angle) * 48;
            const cy = 70 + Math.sin(angle) * 48;
            return <circle key={i} cx={cx} cy={cy} r="4" className="fill-sky-300/40" />;
          })}
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 360 150" className="w-full h-full stroke-sky-300 fill-none" strokeWidth="1.1">
          <circle cx="280" cy="75" r="52" strokeDasharray="5 4" />
          <circle cx="280" cy="75" r="28" className="fill-sky-400/10" />
          <line x1="20" y1="115" x2="340" y2="35" strokeDasharray="3 3" />
          <polyline points="30,95 110,65 185,85 280,45" strokeWidth="1.6" />
        </svg>
      );
  }
}

/**
 * Asymmetric Gallery Span + Height Classes (Tall, Wide, Square, Medium, Large, Banner)
 */
const SHAPE_CLASSES = {
  tall: 'sm:col-span-3 lg:col-span-4 sm:row-span-2 min-h-[210px] sm:min-h-[356px]',
  wide: 'sm:col-span-6 lg:col-span-8 sm:row-span-1 min-h-[168px]',
  large: 'sm:col-span-6 lg:col-span-7 sm:row-span-2 min-h-[210px] sm:min-h-[356px]',
  medium: 'sm:col-span-3 lg:col-span-5 sm:row-span-1 min-h-[168px]',
  square: 'sm:col-span-3 lg:col-span-4 sm:row-span-1 min-h-[168px]',
  banner: 'sm:col-span-6 lg:col-span-12 sm:row-span-1 min-h-[168px]',
};

/**
 * Unified Oceanic Sci-Fi Blueprint Theme for all cards
 */
const UNIFIED_BLUEPRINT_THEME = {
  tile: 'from-[#07224D]/88 via-[#0A316B]/78 to-[#051636]/92 border-sky-300/35 hover:border-sky-300/90 shadow-[0_10px_35px_rgba(2,132,199,0.22)] hover:shadow-[0_12px_45px_rgba(56,189,248,0.35)]',
  activeStage:
    'from-[#061D44]/95 via-[#082A5E]/92 to-[#04112B]/96 border-sky-300/75 shadow-[0_0_65px_rgba(56,189,248,0.3)]',
  badge: 'bg-sky-400/15 text-sky-200 border-sky-300/35',
  button: 'bg-sky-400 hover:bg-sky-300 text-slate-950',
};

export function MosaicStageGrid({ items = [], isAr = false }) {
  const [activeId, setActiveId] = useState(null);
  const [stage, setStage] = useState('mosaic'); // 'mosaic' | 'preview' | 'full'
  const [switchDir, setSwitchDir] = useState('enter'); // 'enter' | 'next' | 'prev'

  const stageContainerRef = useRef(null);

  const activeIdx = items.findIndex((it) => it.id === activeId);
  const activeItem = activeIdx >= 0 ? items[activeIdx] : null;

  const scrollStageIntoComfortView = useCallback(() => {
    requestAnimationFrame(() => {
      const el = stageContainerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      // Gently align top of the unified stage below sticky navbar (~84px) only if scrolled past or cramped
      if (rect.top < 76 || rect.top > window.innerHeight * 0.45) {
        const targetTop = window.scrollY + rect.top - 84;
        window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
      }
    });
  }, []);

  /**
   * Open card from Mosaic Grid into unified Stage 2 (Preview)
   */
  const handleOpenFromMosaic = (id) => {
    setSwitchDir('enter');
    setActiveId(id);
    setStage('preview');
    scrollStageIntoComfortView();
  };

  /**
   * Seamlessly switch to another card in place (works in BOTH Preview & Full Expand with ZERO scroll jump!)
   */
  const handleSwitchCard = useCallback(
    (targetIdx) => {
      if (!items.length) return;
      const normalized = ((targetIdx % items.length) + items.length) % items.length;
      const nextItem = items[normalized];
      if (!nextItem || nextItem.id === activeId) return;

      const forward =
        activeIdx < 0
          ? true
          : normalized === 0 && activeIdx === items.length - 1
          ? true
          : normalized === items.length - 1 && activeIdx === 0
          ? false
          : normalized > activeIdx;

      setSwitchDir(forward ? 'next' : 'prev');
      setActiveId(nextItem.id);
    },
    [items, activeId, activeIdx]
  );

  const handleStep = useCallback(
    (delta) => {
      if (activeIdx < 0) return;
      handleSwitchCard(activeIdx + delta);
    },
    [activeIdx, handleSwitchCard]
  );

  const handleCloseToMosaic = useCallback((e) => {
    e?.stopPropagation();
    setStage('mosaic');
    setActiveId(null);
    setSwitchDir('enter');
  }, []);

  const handleFullExpand = (e) => {
    e?.stopPropagation();
    setSwitchDir('enter');
    setStage('full');
    scrollStageIntoComfortView();
  };

  const handleBackToPreview = (e) => {
    e?.stopPropagation();
    setSwitchDir('enter');
    setStage('preview');
    scrollStageIntoComfortView();
  };

  /**
   * Keyboard shortcuts when a card is open (Esc closes; Left/Right arrows step cleanly)
   */
  useEffect(() => {
    if (stage === 'mosaic' || !activeItem) return;

    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      // Only handle keyboard shortcuts if this stage container is currently visible in viewport
      const el = stageContainerRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const inView = rect.bottom > 80 && rect.top < window.innerHeight - 80;
        if (!inView) return;
      }

      if (e.key === 'Escape') {
        e.preventDefault();
        handleCloseToMosaic();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleStep(isAr ? -1 : 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handleStep(isAr ? 1 : -1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [stage, activeItem, isAr, handleCloseToMosaic, handleStep]);

  const contentAnimClass =
    switchDir === 'next'
      ? isAr
        ? 'animate-card-prev'
        : 'animate-card-next'
      : switchDir === 'prev'
      ? isAr
        ? 'animate-card-next'
        : 'animate-card-prev'
      : 'animate-stage-enter';

  // =========================================================================
  // STAGE 1: ASYMMETRIC COSMIC BLUEPRINT MOSAIC GRID (UNCHANGED VISUAL COVER)
  // =========================================================================
  if (stage === 'mosaic' || !activeItem) {
    return (
      <div
        ref={stageContainerRef}
        className="grid grid-cols-1 sm:grid-cols-6 lg:grid-cols-12 gap-4 animate-stage-enter"
      >
        {items.map((item, idx) => {
          const layoutClass = SHAPE_CLASSES[item.shape] || SHAPE_CLASSES.medium;
          return (
            <div
              key={item.id}
              onClick={() => handleOpenFromMosaic(item.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleOpenFromMosaic(item.id);
                }
              }}
              className={`${layoutClass} card-stage-transition group relative rounded-3xl bg-gradient-to-br backdrop-blur-2xl overflow-hidden text-left rtl:text-right flex flex-col justify-between ${UNIFIED_BLUEPRINT_THEME.tile} border p-6 cursor-pointer hover:-translate-y-1`}
            >
              {/* Blueprint Grid */}
              <div
                className="absolute inset-0 pointer-events-none opacity-15"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)',
                  backgroundSize: '20px 20px',
                }}
              />

              {/* Wireframe Watermark */}
              <div className="absolute inset-0 p-4 pointer-events-none flex items-center justify-center opacity-25 group-hover:opacity-50 group-hover:scale-105 transition-all duration-500">
                <CardBlueprintWatermark id={item.id} />
              </div>

              {/* Card Cover Content */}
              <div
                className={`relative z-10 flex flex-col justify-between flex-1 ${
                  item.shape === 'tall' || item.shape === 'large'
                    ? 'min-h-[170px] sm:min-h-[305px]'
                    : 'min-h-[120px]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 w-full">
                  <span
                    className={`font-mono text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border ${UNIFIED_BLUEPRINT_THEME.badge}`}
                  >
                    0{idx + 1}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 group-hover:bg-sky-400 group-hover:text-slate-950 border border-white/20 text-[10px] font-mono font-bold text-sky-200 transition-all duration-300">
                    <span>{isAr ? 'فتح المخطط' : 'OPEN BLUEPRINT'}</span>
                    <Maximize2 className="w-3 h-3" />
                  </span>
                </div>

                <div className="mt-auto pt-4">
                  <h3 className="text-base sm:text-lg lg:text-xl font-extrabold font-title text-white leading-snug tracking-tight group-hover:text-sky-200 transition-colors drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]">
                    {item.title}
                  </h3>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  // =========================================================================
  // STAGE 2 (PREVIEW) & STAGE 3 (FULL EXPAND) — UNIFIED ZERO-JUMP STAGE
  // Fixed Top Switcher Bar stays pinned above the card so switching 01->02->03->04
  // never shifts layout or jumps scroll!
  // =========================================================================
  const isFull = stage === 'full';
  const prevItem = items[(activeIdx - 1 + items.length) % items.length];
  const nextItem = items[(activeIdx + 1) % items.length];

  return (
    <div ref={stageContainerRef} className="space-y-4 animate-stage-enter">
      {/* Sleek Zero-Scrollbar Floating Capsule Switcher (Matches Top Navbar Aesthetic) */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-1">
        {/* Left: Back to Mosaic Grid */}
        <button
          type="button"
          onClick={handleCloseToMosaic}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#051534]/85 hover:bg-sky-500/20 backdrop-blur-2xl border border-sky-300/30 hover:border-sky-300/70 text-xs font-mono font-bold text-sky-100 hover:text-white transition-all shadow-[0_8px_25px_rgba(2,132,199,0.18)]"
          title={isAr ? 'العودة لكل البطاقات (Esc)' : 'Back to all cards (Esc)'}
        >
          <LayoutGrid className="w-3.5 h-3.5 text-sky-300" />
          <span>{isAr ? 'كل البطاقات' : 'All Cards'}</span>
        </button>

        {/* Center: Expanding Number Capsule (Zero Scrollbar, Active Pill Always Visible, Hover Tooltip) */}
        <div
          className="flex flex-wrap items-center justify-center gap-1.5 px-2 py-1.5 rounded-full bg-[#051534]/88 backdrop-blur-2xl border border-sky-300/30 shadow-[0_10px_30px_rgba(2,132,199,0.22)]"
          role="tablist"
          aria-label={isAr ? 'التنقل بين البطاقات' : 'Switch cards'}
        >
          {items.map((it, i) => {
            const selected = it.id === activeItem.id;
            return (
              <button
                key={it.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => handleSwitchCard(i)}
                className={`group/pill relative inline-flex items-center justify-center gap-2 rounded-full font-mono text-xs transition-all duration-300 ${
                  selected
                    ? 'px-4 py-1.5 bg-sky-400 text-slate-950 font-extrabold shadow-[0_0_20px_rgba(56,189,248,0.5)] max-w-[230px] sm:max-w-[280px]'
                    : 'w-8 h-8 bg-white/5 hover:bg-sky-400/25 text-sky-200 hover:text-white border border-white/10 hover:border-sky-300/50 font-bold'
                }`}
              >
                <span className="shrink-0 tabular-nums">0{i + 1}</span>
                {selected && (
                  <span className="truncate font-sans text-xs font-bold">{it.title}</span>
                )}
                {!selected && (
                  <span className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1 rounded-full bg-[#041028]/95 border border-sky-300/40 text-[11px] font-sans font-semibold text-sky-100 shadow-xl opacity-0 translate-y-1 group-hover/pill:opacity-100 group-hover/pill:translate-y-0 transition-all duration-200 z-30">
                    {it.title}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Right: Sleek Circular Prev / Counter / Next */}
        <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#051534]/85 backdrop-blur-2xl border border-sky-300/30 shadow-[0_8px_25px_rgba(2,132,199,0.18)]">
          <button
            type="button"
            onClick={() => handleStep(-1)}
            className="w-8 h-8 rounded-full inline-flex items-center justify-center text-sky-200 hover:bg-sky-400 hover:text-slate-950 transition-colors"
            title={prevItem ? `${isAr ? 'السابق:' : 'Previous:'} ${prevItem.title}` : undefined}
            aria-label={isAr ? 'البطاقة السابقة' : 'Previous card'}
          >
            <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
          </button>

          <span className="px-2 font-mono text-[11px] font-bold text-sky-300 tabular-nums select-none">
            0{activeIdx + 1} / 0{items.length}
          </span>

          <button
            type="button"
            onClick={() => handleStep(1)}
            className="w-8 h-8 rounded-full inline-flex items-center justify-center text-sky-200 hover:bg-sky-400 hover:text-slate-950 transition-colors"
            title={nextItem ? `${isAr ? 'التالي:' : 'Next:'} ${nextItem.title}` : undefined}
            aria-label={isAr ? 'البطاقة التالية' : 'Next card'}
          >
            <ChevronRight className="w-4 h-4 rtl:rotate-180" />
          </button>
        </div>
      </div>

      {/* Main Active Card Stage (Rock-steady outer frame, silky directional switch inside) */}
      <div
        className={`relative rounded-3xl bg-gradient-to-br backdrop-blur-2xl overflow-hidden text-left rtl:text-right border-2 p-5 sm:p-8 ${UNIFIED_BLUEPRINT_THEME.activeStage}`}
      >
        {/* Subtle Blueprint Grid */}
        <div
          className="absolute inset-0 pointer-events-none opacity-10"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        />

        {/* Keyed Inner Content for Silky 240ms Crossfade-Slide */}
        <div key={`${activeItem.id}-${stage}`} className={`relative z-10 ${contentAnimClass}`}>
          {!isFull ? (
            /* -------------------- STAGE 2: PREVIEW VIEW -------------------- */
            <div>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                {/* Inner Box 1: Title, Category & Concise Explanation */}
                <div className="lg:col-span-5 rounded-2xl bg-[#04122C]/85 border border-sky-300/25 p-6 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border ${UNIFIED_BLUEPRINT_THEME.badge}`}
                      >
                        {activeItem.badge}
                      </span>
                      <button
                        type="button"
                        onClick={handleCloseToMosaic}
                        className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors"
                        title={isAr ? 'إغلاق (Esc)' : 'Close (Esc)'}
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-extrabold font-title text-white leading-snug">
                      {activeItem.title}
                    </h3>

                    {activeItem.subtitle && (
                      <p className="text-xs font-mono text-sky-300">{activeItem.subtitle}</p>
                    )}

                    <p className="text-xs sm:text-sm text-slate-200 font-sans leading-relaxed pt-1">
                      {activeItem.summary}
                    </p>
                  </div>

                  {activeItem.tags && (
                    <div className="pt-4 border-t border-sky-300/15 flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
                      {activeItem.tags.map((tg, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-0.5 rounded-md bg-sky-400/10 text-sky-200 border border-sky-300/25"
                        >
                          {tg}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Inner Box 2: Interactive Blueprint / Technical Diagram */}
                <div className="lg:col-span-7 rounded-2xl bg-[#04122C]/90 border border-sky-300/25 overflow-hidden flex flex-col justify-center">
                  {activeItem.renderDiagram ? (
                    activeItem.renderDiagram()
                  ) : (
                    <div className="p-8 text-center text-slate-400 font-mono text-xs">
                      Blueprint Schematic Preview
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom Action Bar: Full Expand + Direct Next Card Hint */}
              <div className="mt-6 pt-5 border-t border-sky-300/20 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => handleStep(1)}
                  className="inline-flex items-center gap-2 text-xs font-mono text-sky-200/85 hover:text-sky-300 transition-colors"
                >
                  <span className="text-slate-400">{isAr ? 'البطاقة التالية:' : 'Next up:'}</span>
                  <span className="font-bold underline decoration-sky-400/50 underline-offset-4">
                    {nextItem.title}
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </button>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={handleCloseToMosaic}
                    className="px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-mono text-xs font-semibold border border-white/20 transition-colors"
                  >
                    {isAr ? 'إغلاق المعاينة' : 'Collapse'}
                  </button>

                  <button
                    type="button"
                    onClick={handleFullExpand}
                    className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-mono text-xs sm:text-sm font-extrabold uppercase tracking-wider shadow-lg transition-transform hover:scale-[1.02] ${UNIFIED_BLUEPRINT_THEME.button}`}
                  >
                    <Maximize2 className="w-4 h-4" />
                    <span>
                      {isAr ? 'تمدد كلي (عرض كل التفاصيل)' : 'Full Expand (Complete View)'}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* -------------------- STAGE 3: FULL EXPAND WORKSPACE -------------------- */
            <div className="text-white">
              {/* Top Bar with Back to Preview & Close Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-sky-300/20">
                <div>
                  <span
                    className={`inline-block font-mono text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border mb-2 ${UNIFIED_BLUEPRINT_THEME.badge}`}
                  >
                    {activeItem.badge}
                  </span>
                  <h3 className="text-2xl sm:text-4xl font-extrabold font-title tracking-tight text-white">
                    {activeItem.title}
                  </h3>
                  {activeItem.subtitle && (
                    <p className="text-xs sm:text-sm font-mono text-sky-300 mt-1">
                      {activeItem.subtitle}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleBackToPreview}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 font-mono text-xs font-semibold text-slate-200 transition-colors"
                  >
                    <Minimize2 className="w-3.5 h-3.5" />
                    <span>{isAr ? 'عودة للمعاينة' : 'Back to Preview'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCloseToMosaic}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-mono text-xs font-extrabold shadow-lg transition-colors"
                  >
                    <X className="w-4 h-4" />
                    <span>{isAr ? 'إخفاء والعودة للبطاقات' : 'Hide & Show All Cards'}</span>
                  </button>
                </div>
              </div>

              {/* Full Content & Interactive Diagram */}
              <div className="mt-8 space-y-8">
                {activeItem.renderFull ? (
                  activeItem.renderFull()
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-6 space-y-6">
                      <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-sans">
                        {activeItem.summary}
                      </p>
                      {activeItem.detailsList && (
                        <div className="space-y-3">
                          <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-sky-300">
                            {isAr ? 'التفاصيل الكاملة والمنهجية:' : 'Complete Technical Details:'}
                          </h4>
                          {activeItem.detailsList.map((dt, i) => (
                            <div
                              key={i}
                              className="p-3.5 rounded-xl bg-white/5 border border-sky-300/20 flex items-start gap-3 text-xs sm:text-sm text-slate-200"
                            >
                              <span className="w-5 h-5 rounded-full bg-sky-400/20 text-sky-300 font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                                {i + 1}
                              </span>
                              <span className="leading-relaxed">{dt}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-sky-300/30 bg-slate-950/90">
                      {activeItem.renderDiagram && activeItem.renderDiagram()}
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Footer: Prev / Next + Return to Grid */}
              <div className="mt-8 pt-6 border-t border-sky-300/20 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleStep(-1)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 font-mono text-xs font-bold text-sky-200 transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
                    <span className="max-w-[160px] truncate">{prevItem.title}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStep(1)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 font-mono text-xs font-bold text-sky-200 transition-colors"
                  >
                    <span className="max-w-[160px] truncate">{nextItem.title}</span>
                    <ChevronRight className="w-4 h-4 rtl:rotate-180" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleCloseToMosaic}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-mono text-xs font-extrabold transition-all"
                >
                  <X className="w-4 h-4" />
                  <span>{isAr ? 'إخفاء والعودة لشبكة البطاقات' : 'Hide & Return to Card Grid'}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MosaicStageGrid;
