import React, { useState, useCallback } from 'react';
import { usePlayground } from '../PlaygroundContext';
import svgPaths from '../../../imports/svg-ilhko2gans';
import pointerPaths from '../../../imports/svg-re0z0r96ui';

/**
 * Map Pin / Extended
 * ──────────────────
 * Pixel-perfect match of Figma "Map pin extended" from Eurocross DS.
 *
 *  ┌────────────────────────────────┐
 *  │ ┌────┐ Zet de pin op uw    › │
 *  │ │car │ locatie                │
 *  │ └────┘                        │
 *  └────────────────────────────────┘
 *                ●
 *
 * Every value is mapped 1:1 to a CSS variable from theme.css:
 *
 *  #fafafa       → var(--background)
 *  #1b1d20       → var(--foreground)
 *  h 44px        → var(--btn-height-m)
 *  h 48px        → var(--fab-size-s)
 *  h 36px        → var(--btn-height-s)
 *  icon 20px     → var(--btn-icon-l)
 *  rounded 8px   → var(--radius-segment)
 *  rounded 4px   → var(--radius-checkbox)
 *  gap/pad 8px   → var(--spacing-sm)
 *  pad 4px       → var(--spacing-xs)
 *  pad 16px      → var(--spacing-md)
 *  font 12px     → var(--text-caption)
 *  font Roboto   → var(--font-body)
 *  weight 400    → var(--font-weight-regular)
 *  shadow        → var(--elevation-sm)
 */

/* ── SVG Icons (exact Figma exports, viewBox 0 0 20 20) ── */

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
        id="car-mask-pin"
        maskUnits="userSpaceOnUse"
        style={{ maskType: 'alpha' }}
        width="20"
        height="20"
        x="0"
        y="0"
      >
        <rect width="20" height="20" fill="#D9D9D9" />
      </mask>
      <g mask="url(#car-mask-pin)">
        <path d={svgPaths.p2edb95f0} fill={color} />
      </g>
    </svg>
  </div>
);

const ChevronRightIcon: React.FC<{ color: string }> = ({ color }) => (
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
        id="chevron-mask-pin"
        maskUnits="userSpaceOnUse"
        style={{ maskType: 'alpha' }}
        width="20"
        height="20"
        x="0"
        y="0"
      >
        <rect width="20" height="20" fill="#D9D9D9" />
      </mask>
      <g mask="url(#chevron-mask-pin)">
        <path d={svgPaths.p32f1ddf0} fill={color} />
      </g>
    </svg>
  </div>
);

/* ── Component ── */

interface PlaygroundMapPinProps {
  text?: string;
}

export const PlaygroundMapPin: React.FC<PlaygroundMapPinProps> = ({ text }) => {
  const {
    isDisabled,
    isLoading,
    componentState,
    addLog,
    inputLabel,
  } = usePlayground();

  const displayText = inputLabel || text || 'Zet de pin op uw locatie';

  const [naturalHovered, setNaturalHovered] = useState(false);
  const [naturalPressed, setNaturalPressed] = useState(false);
  const [naturalFocused, setNaturalFocused] = useState(false);

  const isPressed =
    componentState === 'pressed' ||
    (componentState === 'default' && naturalPressed);
  const isFocused =
    componentState === 'focused' ||
    (componentState === 'default' && naturalFocused);

  const handleClick = useCallback(() => {
    if (isDisabled || isLoading) return;
    addLog('MapPin (extended): clicked — navigate to location');
  }, [isDisabled, isLoading, addLog]);

  /* ── Loading skeleton ── */
  if (isLoading) {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 'var(--spacing-sm)',
        }}
      >
        <div
          className="animate-pulse"
          style={{
            width: '220px',
            height: 'var(--btn-height-m)',
            borderRadius: 'var(--radius-segment)',
            backgroundColor: 'var(--muted)',
          }}
        />
        <div
          className="animate-pulse"
          style={{
            width: '12px',
            height: '12px',
            borderRadius: '50%',
            backgroundColor: 'var(--muted)',
          }}
        />
      </div>
    );
  }

  /* ── State-aware colours ── */
  const pinBg = isDisabled ? 'var(--muted)' : 'var(--background)';
  const badgeBg = isDisabled ? 'var(--muted-foreground)' : 'var(--foreground)';
  const fg = isDisabled ? 'var(--muted-foreground)' : 'var(--foreground)';

  const pinShadow = (() => {
    if (isDisabled) return 'none';
    if (isFocused) return '0 0 0 2px var(--ring), var(--elevation-sm)';
    if (isPressed) return '0px 1px 8px 0px rgba(0,0,0,0.18)';
    return 'var(--elevation-sm)';
  })();

  return (
    /* ── Root: flex-col, items-center, gap var(--spacing-sm) [8px] ── */
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 'var(--spacing-sm)',
      }}
    >
      {/* ── PinContent: bg var(--background), h var(--btn-height-m) [44px], rounded var(--radius-segment) [8px] ── */}
      <button
        type="button"
        disabled={isDisabled}
        onClick={handleClick}
        onMouseEnter={() => setNaturalHovered(true)}
        onMouseLeave={() => {
          setNaturalHovered(false);
          setNaturalPressed(false);
        }}
        onMouseDown={() => {
          if (!isDisabled) setNaturalPressed(true);
        }}
        onMouseUp={() => setNaturalPressed(false)}
        onFocus={() => setNaturalFocused(true)}
        onBlur={() => setNaturalFocused(false)}
        style={{
          position: 'relative',
          height: 'var(--btn-height-m)',
          backgroundColor: pinBg,
          borderRadius: 'var(--radius-segment)',
          border: 'none',
          padding: 0,
          cursor: isDisabled ? 'not-allowed' : 'pointer',
          opacity: isDisabled ? 0.6 : 1,
          outline: 'none',
          flexShrink: 0,
          fontFamily: 'var(--font-body)',
        }}
      >
        {/* ── Inner flex row: gap 2px, items-center, overflow-clip, rounded inherit ── */}
        <div
          style={{
            display: 'flex',
            gap: '2px',
            height: '100%',
            alignItems: 'center',
            overflow: 'hidden',
            borderRadius: 'inherit',
          }}
        >
          {/* ── LeadingContent: h var(--fab-size-s) [48px], p var(--spacing-xs) [4px], rounded var(--radius-segment) [8px] ── */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              height: 'var(--fab-size-s)',
              padding: 'var(--spacing-xs)',
              borderRadius: 'var(--radius-segment)',
              overflow: 'hidden',
              flexShrink: 0,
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
              {/* ── Frame overlay border (decorative, same colour as badge bg) ── */}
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

          {/* ── MiddleContent: h var(--btn-height-s) [36px], pl var(--spacing-xs) [4px], pr var(--spacing-sm) [8px], py 2px ── */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              justifyContent: 'center',
              height: 'var(--btn-height-s)',
              paddingLeft: 'var(--spacing-xs)',
              paddingRight: 'var(--spacing-sm)',
              paddingTop: '2px',
              paddingBottom: '2px',
              flexShrink: 0,
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-caption)',
                fontWeight: 'var(--font-weight-regular)',
                lineHeight: 1.5,
                letterSpacing: '0.12px',
                color: fg,
                whiteSpace: 'pre-wrap',
                width: '100px',
                margin: 0,
                padding: 0,
              }}
            >
              {displayText}
            </span>
          </div>

          {/* ── TrailingContent: p var(--spacing-sm) [8px] ── */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              justifyContent: 'center',
              padding: 'var(--spacing-sm)',
              flexShrink: 0,
            }}
          >
            <ChevronRightIcon color={fg} />
          </div>
        </div>

        {/* ── PinContent overlay: near-invisible border + elevation-sm shadow ── */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: 'var(--radius-segment)',
            border: '1px solid rgba(255,255,255,0.01)',
            boxShadow: pinShadow,
            pointerEvents: 'none',
          }}
        />
      </button>

      {/* ── Pointer dot: 12×12 logical size, 8px below card (gap from parent flex) ── */}
      <div
        style={{
          position: 'relative',
          width: '12px',
          height: '12px',
          flexShrink: 0,
          '--fill-0': fg,
          '--stroke-0': pinBg,
        } as React.CSSProperties}
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: '-8.33% -41.67% -75% -41.67%',
          }}
        >
          <svg
            className="block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 22 22"
          >
            <g filter={isDisabled ? undefined : 'url(#filter0_dd_96_138)'}>
              <path
                clipRule="evenodd"
                d={pointerPaths.p375f300}
                fill="var(--fill-0, #1B1D20)"
                fillRule="evenodd"
              />
              <path
                d={pointerPaths.p3e6e2600}
                stroke="var(--stroke-0, #FAFAFA)"
                strokeWidth="2"
              />
            </g>
            <defs>
              <filter
                colorInterpolationFilters="sRGB"
                filterUnits="userSpaceOnUse"
                height="22"
                id="filter0_dd_96_138"
                width="22"
                x="0"
                y="0"
              >
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feMorphology in="SourceAlpha" operator="erode" radius="1" result="effect1_dropShadow_96_138" />
                <feOffset dy="4" />
                <feGaussianBlur stdDeviation="3" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_96_138" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feMorphology in="SourceAlpha" operator="erode" radius="1" result="effect2_dropShadow_96_138" />
                <feOffset dy="2" />
                <feGaussianBlur stdDeviation="2" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.06 0" />
                <feBlend in2="effect1_dropShadow_96_138" mode="normal" result="effect2_dropShadow_96_138" />
                <feBlend in="SourceGraphic" in2="effect2_dropShadow_96_138" mode="normal" result="shape" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
    </div>
  );
};