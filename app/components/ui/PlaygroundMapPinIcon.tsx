import React, { useState, useCallback, useRef } from 'react';
import { usePlayground } from '../PlaygroundContext';
import svgPaths from '../../../imports/svg-97omb2p0fd';

/**
 * Map Pin / Icon-only
 * ───────────────────
 * Pixel-perfect match of Figma "Map pin" (compact) from Eurocross DS.
 *
 *  ┌────────┐
 *  │  car   │    ← dark square with car icon
 *  └────────┘
 *      ●        ← pointer dot (stays in place while dragging)
 *
 * On press/drag the square lifts up from the dot.
 *
 * Default state  → gap var(--spacing-xs)   [4px]
 * Dragging state → gap 12px               (square floats up)
 *
 * Every value mapped 1:1 to a CSS variable from theme.css:
 *
 *  h 48px        → var(--fab-size-s)
 *  p 4px         → var(--spacing-xs)
 *  p 8px         → var(--spacing-sm)
 *  icon 20px     → var(--btn-icon-l)
 *  rounded 8px   → var(--radius-segment)
 *  rounded 4px   → var(--radius-checkbox)
 *  shadow        → var(--elevation-sm)
 *  font Roboto   → var(--font-body)
 */

/* ── Car icon (exact Figma export, viewBox 0 0 20 20) ── */

const CarIcon: React.FC<{ color: string }> = ({ color }) => (
  <div
    style={{
      position: 'relative',
      flexShrink: 0,
      width: 'var(--btn-icon-l)',
      height: 'var(--btn-icon-l)',
    }}
  >
    <svg
      className="block size-full"
      fill="none"
      preserveAspectRatio="none"
      viewBox="0 0 20 20"
      aria-hidden="true"
    >
      <mask
        id="car-mask-pin-icon"
        maskUnits="userSpaceOnUse"
        style={{ maskType: 'alpha' }}
        width="20"
        height="20"
        x="0"
        y="0"
      >
        <rect width="20" height="20" fill="#D9D9D9" />
      </mask>
      <g mask="url(#car-mask-pin-icon)">
        <path d={svgPaths.p2edb95f0} fill={color} />
      </g>
    </svg>
  </div>
);

/* ── Component ── */

export const PlaygroundMapPinIcon: React.FC = () => {
  const {
    isDisabled,
    isLoading,
    componentState,
    addLog,
  } = usePlayground();

  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef(false);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent) => {
      if (isDisabled || isLoading) return;
      dragRef.current = true;
      setIsDragging(true);
      (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
      addLog('MapPin (icon): drag started — square lifted');
    },
    [isDisabled, isLoading, addLog],
  );

  const handlePointerUp = useCallback(() => {
    if (!dragRef.current) return;
    dragRef.current = false;
    setIsDragging(false);
    addLog('MapPin (icon): drag ended — square dropped');
  }, [addLog]);

  /* ── Loading skeleton ── */
  if (isLoading) {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 'var(--spacing-xs)',
        }}
      >
        <div
          className="animate-pulse"
          style={{
            width: 'var(--fab-size-s)',
            height: 'var(--fab-size-s)',
            borderRadius: 'var(--radius-segment)',
            backgroundColor: 'var(--muted)',
          }}
        />
        <div
          className="animate-pulse"
          style={{
            width: '10px',
            height: '10px',
            borderRadius: '50%',
            backgroundColor: 'var(--muted)',
          }}
        />
      </div>
    );
  }

  /* ── State-aware colours ── */
  const badgeBg = isDisabled ? 'var(--muted-foreground)' : 'var(--foreground)';
  const fg = isDisabled ? 'var(--muted-foreground)' : 'var(--foreground)';
  const pinBg = isDisabled ? 'var(--muted)' : 'var(--background)';

  /* Forced componentState overrides natural drag */
  const isPressed =
    componentState === 'pressed' || (componentState === 'default' && isDragging);

  /* Gap: 4px default, 12px while dragging/pressed */
  const gap = isPressed ? '12px' : 'var(--spacing-xs)';

  /* Square lifts up slightly while dragging */
  const squareTranslateY = isPressed ? '-4px' : '0px';

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap,
        transition: 'gap 200ms ease-out',
      }}
    >
      {/* ── Square (LeadingContent) ── */}
      <div
        role="button"
        tabIndex={isDisabled ? -1 : 0}
        aria-label="Map pin icon"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          height: 'var(--fab-size-s)',
          padding: 'var(--spacing-xs)',
          borderRadius: 'var(--radius-segment)',
          overflow: 'hidden',
          flexShrink: 0,
          cursor: isDisabled ? 'not-allowed' : 'grab',
          opacity: isDisabled ? 0.6 : 1,
          outline: 'none',
          transform: `translateY(${squareTranslateY})`,
          transition: 'transform 200ms ease-out',
          boxShadow: 'var(--elevation-sm)',
          touchAction: 'none',
          userSelect: 'none',
        }}
      >
        {/* ── Frame: rounded var(--radius-checkbox) [4px] ── */}
        <div
          style={{
            position: 'relative',
            borderRadius: 'var(--radius-checkbox)',
            flexShrink: 0,
          }}
        >
          {/* ── Content: bg var(--foreground), p var(--spacing-sm) [8px], overflow-clip ── */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              overflow: 'hidden',
              borderRadius: 'inherit',
              backgroundColor: badgeBg,
              padding: 'var(--spacing-sm)',
            }}
          >
            <CarIcon color="var(--background)" />
          </div>
          {/* ── Frame overlay border (decorative) ── */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: 'var(--radius-checkbox)',
              border: `1px solid ${badgeBg}`,
              pointerEvents: 'none',
            }}
          />
        </div>
      </div>

      {/* ── PinPointerWrapper: 44×12 SVG pointer dot ── */}
      <div
        style={{
          position: 'relative',
          width: '44px',
          height: '12px',
          flexShrink: 0,
          '--fill-0': fg,
          '--stroke-0': pinBg,
        } as React.CSSProperties}
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 44 12"
          aria-hidden="true"
        >
          <path
            d={svgPaths.p21cf580}
            fill="var(--fill-0, #1B1D20)"
            stroke="var(--stroke-0, #FAFAFA)"
            strokeWidth="2"
          />
        </svg>
      </div>
    </div>
  );
};