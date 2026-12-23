import {useCallback, useRef, useState} from 'react';
import {MoveHorizontal} from 'lucide-react';
import {SafeImage} from './SafeImage';

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
  beforeLabel?: string;
  afterLabel?: string;
  initialPosition?: number;
  aspectClass?: string;
  imageClassName?: string;
  darkFrame?: boolean;
  ariaLabel: string;
}

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
  beforeLabel = 'Antes',
  afterLabel = 'Depois',
  initialPosition = 50,
  aspectClass = 'aspect-[4/3]',
  imageClassName = 'object-cover object-center',
  darkFrame = false,
  ariaLabel,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(initialPosition);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(96, Math.max(4, raw));
    setPosition(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore pointer capture errors on unsupported mobile browsers
    }
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Safe fallback
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(4, p - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(96, p + 5));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setPosition(6);
    } else if (e.key === 'End') {
      e.preventDefault();
      setPosition(94);
    }
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={`relative w-full max-w-full min-w-0 ${aspectClass} overflow-hidden rounded-2xl select-none cursor-ew-resize touch-pan-y ${
        darkFrame
          ? 'ring-1 ring-white/15 shadow-2xl shadow-black/40 bg-[#081426]'
          : 'ring-1 ring-slate-200/80 shadow-lg shadow-slate-900/5 bg-slate-100'
      }`}
    >
      {/* After (Clean) — base full layer */}
      <SafeImage
        src={afterSrc}
        alt={afterAlt}
        loading="eager"
        className={`absolute inset-0 w-full h-full max-w-none pointer-events-none ${imageClassName}`}
      />

      {/* Before (Dirty) — clipped overlay layer with overflow containment */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{clipPath: `inset(0 ${100 - position}% 0 0)`}}
      >
        <SafeImage
          src={beforeSrc}
          alt={beforeAlt}
          loading="eager"
          className={`absolute inset-0 w-full h-full max-w-none ${imageClassName}`}
        />
      </div>

      {/* Measured contrast edge labels */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 left-2.5 sm:top-3.5 sm:left-3.5 max-w-[44%] truncate px-2 sm:px-2.5 py-1 rounded-md bg-[#081426]/80 backdrop-blur-sm text-[10.5px] sm:text-[11px] font-semibold tracking-wide text-white"
      >
        {beforeLabel}
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 max-w-[44%] truncate px-2 sm:px-2.5 py-1 rounded-md bg-sky-600/90 backdrop-blur-sm text-[10.5px] sm:text-[11px] font-semibold tracking-wide text-white"
      >
        {afterLabel}
      </span>

      {/* Divider line & draggable handle (touch-none on handle for smooth drag) */}
      <div
        className="pointer-events-none absolute inset-y-0 w-[2px] bg-white shadow-[0_0_12px_rgba(8,20,38,0.55)]"
        style={{left: `${position}%`, transform: 'translateX(-50%)'}}
      />
      <div
        role="slider"
        tabIndex={0}
        aria-label={ariaLabel}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        onKeyDown={handleKeyDown}
        onPointerDown={(e) => {
          e.stopPropagation();
          handlePointerDown(e);
        }}
        style={{left: `${position}%`, transform: 'translate(-50%, -50%)'}}
        className="absolute top-1/2 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-white text-[#081426] shadow-[0_4px_20px_rgba(8,20,38,0.35)] ring-2 ring-sky-500 touch-none transition-transform duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-400 active:scale-95"
      >
        <MoveHorizontal
          className="h-4.5 w-4.5 sm:h-5 sm:w-5 text-sky-600"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
