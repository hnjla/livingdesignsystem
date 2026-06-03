import React, { useState, useCallback, useEffect, useRef } from 'react';
import { usePlayground } from '../PlaygroundContext';

/**
 * PlaygroundScrollIndicator
 * ─────────────────────────
 * Custom scroll-position indicator matching the Figma "scroll_indicator" spec.
 *
 * Renders a track with a draggable thumb whose size represents the visible
 * content ratio and whose position represents the current scroll offset.
 *
 * Variations:
 *  - Orientation: vertical (default) | horizontal
 *  - Thumb size:  percentage of track (e.g. 30 = 30% visible → 70% scrollable)
 *  - Thumb position: 0–100 percentage along scrollable range
 *
 * Visual mapping:
 *  - Track bg:   var(--card)  (white track container, 10px cross-axis)
 *  - Thumb:      var(--muted-foreground)  — #99a1af in light, adapts in dark
 *  - Thumb radius: 2px
 *  - Thumb width:  4px (vertical) / height: 4px (horizontal)
 *  - Track width:  10px (vertical) / height: 10px (horizontal)
 *
 * All colours derived from CSS variables.
 */

export type ScrollOrientation = 'vertical' | 'horizontal';

interface PlaygroundScrollIndicatorProps {
  /** vertical or horizontal bar */
  orientation?: ScrollOrientation;
  /** Height (vertical) or width (horizontal) of the track in px */
  trackLength?: number;
  /** Thumb size as percentage of track (10–90). Represents visible ratio. */
  thumbRatio?: number;
  /** Initial thumb position 0–100 along scrollable range */
  defaultPosition?: number;
  /** Whether the user can drag the thumb */
  interactive?: boolean;
  /** Auto-scroll animation speed in ms per tick (0 = off) */
  autoScroll?: number;
}

export const PlaygroundScrollIndicator: React.FC<PlaygroundScrollIndicatorProps> = ({
  orientation = 'vertical',
  trackLength = 120,
  thumbRatio = 30,
  defaultPosition = 0,
  interactive = true,
  autoScroll = 0,
}) => {
  const {
    isDisabled,
    isLoading,
    componentState,
    addLog,
  } = usePlayground();

  const [position, setPosition] = useState(defaultPosition);
  const isDragging = useRef(false);
  const trackRef = useRef<HTMLDivElement>(null);

  // Clamp thumb ratio between 10% and 90%
  const clampedRatio = Math.max(10, Math.min(90, thumbRatio));
  const thumbPx = (trackLength * clampedRatio) / 100;
  const scrollRange = trackLength - thumbPx;
  const thumbOffset = (scrollRange * Math.max(0, Math.min(100, position))) / 100;

  /* ── Auto-scroll loop ── */
  useEffect(() => {
    if (!autoScroll || autoScroll <= 0 || isDisabled) return;
    let dir = 1;
    const interval = setInterval(() => {
      setPosition((prev) => {
        const next = prev + dir * 2;
        if (next >= 100) { dir = -1; return 100; }
        if (next <= 0) { dir = 1; return 0; }
        return next;
      });
    }, autoScroll);
    return () => clearInterval(interval);
  }, [autoScroll, isDisabled]);

  /* ── Drag logic ── */
  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    if (!interactive || isDisabled || isLoading) return;
    isDragging.current = true;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    addLog(`Scroll indicator: drag start`);
  }, [interactive, isDisabled, isLoading, addLog]);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!isDragging.current || !trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    let ratio: number;
    if (orientation === 'vertical') {
      ratio = (e.clientY - rect.top - thumbPx / 2) / scrollRange;
    } else {
      ratio = (e.clientX - rect.left - thumbPx / 2) / scrollRange;
    }
    setPosition(Math.max(0, Math.min(100, ratio * 100)));
  }, [orientation, thumbPx, scrollRange]);

  const handlePointerUp = useCallback(() => {
    if (isDragging.current) {
      isDragging.current = false;
      addLog(`Scroll indicator: drag end (${Math.round(position)}%)`);
    }
  }, [addLog, position]);

  /* ── Track click (jump to position) ── */
  const handleTrackClick = useCallback((e: React.MouseEvent) => {
    if (!interactive || isDisabled || isLoading || !trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    let ratio: number;
    if (orientation === 'vertical') {
      ratio = (e.clientY - rect.top - thumbPx / 2) / scrollRange;
    } else {
      ratio = (e.clientX - rect.left - thumbPx / 2) / scrollRange;
    }
    const next = Math.max(0, Math.min(100, ratio * 100));
    setPosition(next);
    addLog(`Scroll indicator: jumped to ${Math.round(next)}%`);
  }, [interactive, isDisabled, isLoading, orientation, thumbPx, scrollRange, addLog]);

  /* ── Loading skeleton ── */
  if (isLoading) {
    const skelStyle: React.CSSProperties = orientation === 'vertical'
      ? { width: '10px', height: `${trackLength}px`, borderRadius: '2px', backgroundColor: 'var(--muted)' }
      : { height: '10px', width: `${trackLength}px`, borderRadius: '2px', backgroundColor: 'var(--muted)' };
    return <div className="animate-pulse" style={skelStyle} />;
  }

  /* ── Forced states from control panel ── */
  const isHovered = componentState === 'hover';
  const isPressed = componentState === 'pressed';

  const getThumbColor = () => {
    if (isDisabled) return 'var(--muted)';
    if (isPressed) return 'var(--foreground)';
    if (isHovered) return 'var(--accent-foreground)';
    return 'var(--muted-foreground)';
  };

  const isVertical = orientation === 'vertical';

  /* ── Track styles ── */
  const trackStyle: React.CSSProperties = {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: isVertical ? 'center' : 'flex-start',
    backgroundColor: 'var(--card)',
    borderRadius: '2px',
    overflow: 'hidden',
    cursor: interactive && !isDisabled ? 'pointer' : 'default',
    opacity: isDisabled ? 0.5 : 1,
    transition: 'opacity 200ms ease',
    ...(isVertical
      ? {
          width: '10px',
          height: `${trackLength}px`,
          paddingBottom: '16px',
          flexDirection: 'column',
        }
      : {
          height: '10px',
          width: `${trackLength}px`,
          paddingRight: '16px',
          flexDirection: 'row',
        }),
  };

  /* ── Thumb styles ── */
  const thumbStyle: React.CSSProperties = {
    position: 'absolute',
    borderRadius: '2px',
    backgroundColor: getThumbColor(),
    transition: isDragging.current
      ? 'background-color 150ms ease'
      : 'background-color 150ms ease, top 80ms ease, left 80ms ease',
    flexShrink: 0,
    ...(isVertical
      ? {
          width: '4px',
          height: `${thumbPx}px`,
          top: `${thumbOffset}px`,
          left: '50%',
          transform: 'translateX(-50%)',
        }
      : {
          height: '4px',
          width: `${thumbPx}px`,
          left: `${thumbOffset}px`,
          top: '50%',
          transform: 'translateY(-50%)',
        }),
  };

  return (
    <div
      ref={trackRef}
      role="scrollbar"
      aria-orientation={orientation}
      aria-valuenow={Math.round(position)}
      aria-valuemin={0}
      aria-valuemax={100}
      tabIndex={interactive && !isDisabled ? 0 : undefined}
      onClick={handleTrackClick}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      style={trackStyle}
    >
      <div style={thumbStyle} />
    </div>
  );
};