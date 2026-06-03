import React from 'react';

type BounceSize = 'sm' | 'lg';

const BOUNCE_DIMS: Record<
  BounceSize,
  { dot: number; gap: number; lift: number }
> = {
  /* Mobile: r=4 → 8px dot, 8px gap, 4px bounce */
  sm: { dot: 8, gap: 8, lift: 4 },
  /* Tablet / Desktop: r=5.6 → 11.2px dot, 11.2px gap, 5.6px bounce */
  lg: { dot: 11.2, gap: 11.2, lift: 5.6 },
};

interface PlaygroundBounceDotsProps {
  /** Visual size — sm (mobile, 8px dots) or lg (tablet/desktop, 11.2px dots) */
  size?: BounceSize;
  /** Animation speed in ms for one full cycle. Default 1200 */
  speed?: number;
}

/**
 * PlaygroundBounceDots
 * ────────────────────
 * Three-dot bounce loader extracted from the Figma design system.
 * Each dot bounces up in sequence; the active dot uses --primary,
 * resting dots use --muted-foreground at reduced opacity.
 * All visual properties derive from CSS variables.
 */
export const PlaygroundBounceDots: React.FC<PlaygroundBounceDotsProps> = ({
  size = 'lg',
  speed = 1200,
}) => {
  const dims = BOUNCE_DIMS[size];
  const dotCount = 3;
  const delayStep = speed / dotCount; // stagger between dots
  const animName = `ec-bounce-dot-${size}`;

  return (
    <>
      {/* Inject keyframes once via a scoped <style> tag */}
      <style>{`
        @keyframes ${animName} {
          0%, 80%, 100% {
            transform: translateY(0);
            opacity: 0.35;
            background-color: var(--muted-foreground);
          }
          40% {
            transform: translateY(-${dims.lift}px);
            opacity: 1;
            background-color: var(--primary);
          }
        }
      `}</style>

      <div
        className="inline-flex items-end justify-center"
        style={{ gap: `${dims.gap}px` }}
        role="status"
        aria-label="Loading"
      >
        {Array.from({ length: dotCount }).map((_, i) => (
          <span
            key={i}
            style={{
              width: `${dims.dot}px`,
              height: `${dims.dot}px`,
              borderRadius: '50%',
              backgroundColor: 'var(--muted-foreground)',
              opacity: 0.35,
              animation: `${animName} ${speed}ms ease-in-out ${i * delayStep}ms infinite`,
            }}
          />
        ))}
      </div>
    </>
  );
};