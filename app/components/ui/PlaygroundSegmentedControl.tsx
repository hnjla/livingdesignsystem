import React, { useState, useCallback, useRef, useLayoutEffect } from 'react';
import { motion } from 'motion/react';
import { usePlayground } from '../PlaygroundContext';

interface SegmentOption {
  value: string;
  label: string;
}

interface SegmentedControlProps {
  name: string;
  options: SegmentOption[];
  defaultValue?: string;
}

/**
 * PlaygroundSegmentedControl
 * ──────────────────────────
 * A single animated pill slides behind the selected segment.
 * The pill is rendered once in the container and repositioned
 * via measured offsets — it never overflows its segment.
 *
 * Container:
 *  • Transparent — no background, no border (per design reference)
 *
 * Selected pill:
 *  • --primary bg, --elevation-sm shadow, pill-shaped (--radius-button)
 *
 * Text:
 *  • Selected: --primary-foreground
 *  • Unselected: --foreground
 *
 * All values from CSS custom-properties.
 */
export const PlaygroundSegmentedControl: React.FC<SegmentedControlProps> = ({
  name,
  options,
  defaultValue,
}) => {
  const { isDisabled: globalDisabled, componentState, addLog } = usePlayground();
  const [selected, setSelected] = useState(defaultValue ?? options[0]?.value ?? '');
  const [naturalFocused, setNaturalFocused] = useState(false);

  /* ── Forced component-level state overrides ── */
  const isFocused = componentState === 'focused' || (componentState === 'default' && naturalFocused);

  const containerRef = useRef<HTMLDivElement>(null);
  const segmentRefs = useRef<Map<string, HTMLButtonElement>>(new Map());

  /* Measured position for the sliding pill */
  const [pillRect, setPillRect] = useState<{ left: number; width: number } | null>(null);

  const measure = useCallback(() => {
    const container = containerRef.current;
    const el = segmentRefs.current.get(selected);
    if (!container || !el) return;
    const cRect = container.getBoundingClientRect();
    const sRect = el.getBoundingClientRect();
    setPillRect({
      left: sRect.left - cRect.left,
      width: sRect.width,
    });
  }, [selected]);

  useLayoutEffect(() => {
    measure();
  }, [measure]);

  /* Re-measure on resize */
  useLayoutEffect(() => {
    const ro = new ResizeObserver(measure);
    if (containerRef.current) ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, [measure]);

  const handleSelect = useCallback(
    (value: string) => {
      if (globalDisabled) return;
      setSelected(value);
      const opt = options.find((o) => o.value === value);
      addLog(`Segmented "${name}": selected "${opt?.label ?? value}"`);
    },
    [globalDisabled, addLog, name, options],
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (globalDisabled) return;
      const idx = options.findIndex((o) => o.value === selected);
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        handleSelect(options[(idx + 1) % options.length].value);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        handleSelect(options[(idx - 1 + options.length) % options.length].value);
      }
    },
    [globalDisabled, options, selected, handleSelect],
  );

  return (
    <div
      ref={containerRef}
      role="radiogroup"
      aria-label={name}
      tabIndex={globalDisabled ? -1 : 0}
      onKeyDown={handleKeyDown}
      onFocus={() => setNaturalFocused(true)}
      onBlur={() => setNaturalFocused(false)}
      className="inline-flex relative"
      style={{
        width: 'fit-content',
        padding: '4px',
        borderRadius: 'var(--radius-card)',
        backgroundColor: 'var(--card)',
        border: '1px solid var(--border)',
        outline: 'none',
        opacity: globalDisabled ? 0.65 : 1,
        cursor: globalDisabled ? 'not-allowed' : 'default',
      }}
    >
      {/* ── Sliding pill (single element, positioned absolutely) ── */}
      {pillRect && (
        <motion.div
          aria-hidden
          className="absolute top-[4px] bottom-[4px]"
          animate={{ left: pillRect.left, width: pillRect.width }}
          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
        >
          <div
            className="w-full h-full"
            style={{
              borderRadius: 'var(--radius-segment)',
              backgroundColor: 'var(--primary)',
              boxShadow: 'var(--elevation-sm)',
              outline: isFocused && !globalDisabled
                ? '2px solid var(--ring)'
                : '2px solid transparent',
              outlineOffset: '2px',
            }}
          />
        </motion.div>
      )}

      {/* ── Segments ── */}
      {options.map((opt) => {
        const isSelected = selected === opt.value;
        return (
          <button
            key={opt.value}
            ref={(el) => {
              if (el) segmentRefs.current.set(opt.value, el);
              else segmentRefs.current.delete(opt.value);
            }}
            type="button"
            role="radio"
            aria-checked={isSelected}
            onClick={() => handleSelect(opt.value)}
            disabled={globalDisabled}
            className="relative z-10 flex items-center justify-center transition-colors duration-150"
            style={{
              minWidth: '86px',
              height: '36px',
              padding: '0 20px',
              border: 'none',
              borderRadius: 'var(--radius-segment)',
              backgroundColor: 'transparent',
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--btn-font-m)',
              fontWeight: 'var(--font-weight-bold)',
              color: isSelected ? 'var(--primary-foreground)' : 'var(--foreground)',
              cursor: globalDisabled ? 'not-allowed' : 'pointer',
              outline: 'none',
              WebkitTapHighlightColor: 'transparent',
            }}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
};