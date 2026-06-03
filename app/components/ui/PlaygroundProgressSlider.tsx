import React, { useState, useEffect, useCallback } from 'react';
import { usePlayground } from '../PlaygroundContext';

type SliderSize = 'sm' | 'lg';

const SLIDER_DIMS: Record<SliderSize, {
  activeW: string; activeH: string;
  dotSize: string; radius: string;
}> = {
  sm: { activeW: '16px', activeH: '6px', dotSize: '4px', radius: 'var(--radius-button)' },
  lg: { activeW: '32px', activeH: '12px', dotSize: '8px', radius: 'var(--radius-segment)' },
};

interface PlaygroundProgressSliderProps {
  /** Total number of dots */
  total?: number;
  /** Initially active dot (0-based) */
  defaultActive?: number;
  /** Auto-advance interval in ms, 0 = off */
  autoPlay?: number;
  /** Visual size: sm (16×6 pill) or lg (32×12 pill) */
  size?: SliderSize;
  /** Callback when active dot changes */
  onChange?: (index: number) => void;
}

/**
 * PlaygroundProgressSlider
 * ────────────────────────
 * Pill-dot pagination indicator extracted from the Figma design system.
 * sm → active 16×6px pill, inactive 4×4px dot
 * lg → active 32×12px pill, inactive 8×8px dot
 * All visual properties derive from CSS variables.
 */
export const PlaygroundProgressSlider: React.FC<PlaygroundProgressSliderProps> = ({
  total = 3,
  defaultActive = 0,
  autoPlay = 0,
  size = 'sm',
  onChange,
}) => {
  const [active, setActive] = useState(defaultActive);
  const { componentState, isDisabled } = usePlayground();
  const [naturalFocused, setNaturalFocused] = useState(false);
  const [naturalHovered, setNaturalHovered] = useState(false);

  /* ── Forced component-level state overrides ── */
  const isFocused = componentState === 'focused' || (componentState === 'default' && naturalFocused);
  const isHovered = componentState === 'hover' || (componentState === 'default' && naturalHovered);

  useEffect(() => {
    setActive(defaultActive);
  }, [defaultActive]);

  useEffect(() => {
    if (!autoPlay || autoPlay <= 0) return;
    const id = setInterval(() => {
      setActive((prev) => {
        const next = (prev + 1) % total;
        onChange?.(next);
        return next;
      });
    }, autoPlay);
    return () => clearInterval(id);
  }, [autoPlay, total, onChange]);

  const handleClick = useCallback(
    (index: number) => {
      setActive(index);
      onChange?.(index);
    },
    [onChange],
  );

  const dims = SLIDER_DIMS[size];

  return (
    <div
      className="flex items-center justify-center"
      onMouseEnter={() => setNaturalHovered(true)}
      onMouseLeave={() => setNaturalHovered(false)}
      style={{
        gap: 'var(--spacing-sm, 8px)',
        padding: '4px',
        borderRadius: dims.radius,
        outline: isFocused && !isDisabled
          ? '2px solid var(--ring)'
          : '2px solid transparent',
        outlineOffset: '4px',
        boxShadow: isFocused && !isDisabled
          ? '0 0 0 3px color-mix(in srgb, var(--ring) 20%, transparent)'
          : undefined,
        transition: 'box-shadow 180ms ease',
      }}
    >
      {Array.from({ length: total }).map((_, i) => {
        const isActive = i === active;
        return (
          <button
            key={i}
            onClick={() => handleClick(i)}
            onFocus={() => setNaturalFocused(true)}
            onBlur={() => setNaturalFocused(false)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={isActive ? 'step' : undefined}
            className="transition-all duration-300 ease-in-out cursor-pointer border-none p-0"
            style={{
              width: isActive ? dims.activeW : dims.dotSize,
              height: isActive ? dims.activeH : dims.dotSize,
              borderRadius: dims.radius,
              backgroundColor: isActive
                ? 'var(--primary)'
                : isHovered && !isDisabled
                  ? 'var(--foreground)'
                  : 'var(--muted-foreground)',
              opacity: isActive ? 1 : isHovered && !isDisabled ? 0.6 : 0.4,
              outline: 'none',
            }}
          />
        );
      })}
    </div>
  );
};