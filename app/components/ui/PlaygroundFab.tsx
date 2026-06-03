import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Loader2, Check, AlertCircle } from 'lucide-react';
import { usePlayground } from '../PlaygroundContext';

/**
 * PlaygroundFab
 * ─────────────
 * 1:1 replica of the Eurocross design-system FAB (Floating Action Button) spec.
 *
 *  Variants : primary | secondary
 *  Sizes    : xxs (32px) | xs (40px) | s (48px) | m (56px)
 *  States   : default → hover → focused → pressed → disabled
 *
 * Every visual value is pulled from CSS custom properties defined in
 * /src/styles/theme.css so the design system owner can update the
 * entire FAB family from one place.
 */

export type FabVariant = 'primary' | 'secondary';
export type FabSize = 'xxs' | 'xs' | 's' | 'm';

interface FabProps {
  onClick?: () => void;
  className?: string;
  variant?: FabVariant;
  size?: FabSize;
  icon?: React.ReactNode;
}

/* ── size → CSS-var map ──────────────────────────────── */
const sizeTokens: Record<FabSize, { size: string; iconSize: number }> = {
  xxs: { size: 'var(--fab-size-xxs)', iconSize: 14 },
  xs:  { size: 'var(--fab-size-xs)',  iconSize: 18 },
  s:   { size: 'var(--fab-size-s)',   iconSize: 22 },
  m:   { size: 'var(--fab-size-m)',   iconSize: 24 },
};

export const PlaygroundFab: React.FC<FabProps> = ({
  onClick,
  className = '',
  variant = 'primary',
  size = 'm',
  icon,
}) => {
  const {
    isLoading: globalLoading,
    isDisabled: globalDisabled,
    isError: globalError,
    componentState,
    addLog,
  } = usePlayground();

  const [localLoading, setLocalLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [naturalHovered, setNaturalHovered] = useState(false);
  const [naturalPressed, setNaturalPressed] = useState(false);
  const [naturalFocused, setNaturalFocused] = useState(false);

  /* ── Forced component-level state overrides ── */
  const isHovered  = componentState === 'hover'   || (componentState === 'default' && naturalHovered);
  const isPressed  = componentState === 'pressed' || (componentState === 'default' && naturalPressed);
  const isFocused  = componentState === 'focused' || (componentState === 'default' && naturalFocused);
  const disabled   = componentState === 'disabled' || globalDisabled;
  const loading    = componentState === 'loading'  || globalLoading || localLoading;
  const tokens = sizeTokens[size];

  const handleClick = useCallback(() => {
    if (disabled || loading) return;

    setLocalLoading(true);
    addLog(`FAB [${variant}/${size}]: Interaction started`);

    setTimeout(() => {
      setLocalLoading(false);
      if (globalError) {
        setStatus('error');
        addLog(`FAB [${variant}/${size}]: Error state triggered`);
        setTimeout(() => setStatus('idle'), 2000);
      } else {
        setStatus('success');
        addLog(`FAB [${variant}/${size}]: Success confirmation`);
        setTimeout(() => setStatus('idle'), 2000);
      }
    }, 1500);

    onClick?.();
  }, [disabled, loading, globalError, addLog, variant, size, onClick]);

  /* ── Variant + state → inline styles ─────────────── */
  const getStyles = (): React.CSSProperties => {
    const base: React.CSSProperties = {
      width: tokens.size,
      height: tokens.size,
      borderRadius: '50%',
      cursor: disabled ? 'not-allowed' : 'pointer',
      border: 'none',
      outline: 'none',
      padding: 0,
      transition:
        'background-color 180ms ease, color 180ms ease, box-shadow 180ms ease, opacity 180ms ease',
    };

    // Focus ring — applied across all variants
    const focusRing = isFocused && !disabled
      ? '0 0 0 3px color-mix(in srgb, var(--ring) 40%, transparent)'
      : undefined;

    /* ── DISABLED ── */
    if (disabled) {
      if (variant === 'primary') {
        return {
          ...base,
          backgroundColor: 'var(--muted)',
          color: 'var(--muted-foreground)',
          opacity: 0.6,
        };
      }
      // secondary
      return {
        ...base,
        backgroundColor: 'var(--card)',
        color: 'var(--muted-foreground)',
        boxShadow: 'var(--elevation-sm)',
        opacity: 0.5,
      };
    }

    /* ── Transient feedback states ── */
    if (status === 'error') {
      return {
        ...base,
        backgroundColor: variant === 'primary' ? 'var(--destructive)' : 'var(--card)',
        color: variant === 'primary' ? 'var(--destructive-foreground)' : 'var(--destructive)',
        boxShadow: [variant === 'secondary' ? 'var(--elevation-sm)' : undefined, focusRing]
          .filter(Boolean).join(', ') || undefined,
      };
    }
    if (status === 'success') {
      return {
        ...base,
        backgroundColor: variant === 'primary'
          ? 'color-mix(in srgb, var(--primary) 85%, var(--foreground))'
          : 'var(--card)',
        color: variant === 'primary' ? 'var(--primary-foreground)' : 'var(--secondary-foreground)',
        boxShadow: [variant === 'secondary' ? 'var(--elevation-sm)' : undefined, focusRing]
          .filter(Boolean).join(', ') || undefined,
      };
    }

    /* ── PRIMARY ── */
    if (variant === 'primary') {
      let bg = 'var(--primary)';
      if (isPressed)      bg = 'color-mix(in srgb, var(--primary) 80%, black)';
      else if (isHovered) bg = 'color-mix(in srgb, var(--primary) 88%, black)';

      return {
        ...base,
        backgroundColor: bg,
        color: 'var(--primary-foreground)',
        boxShadow: focusRing,
      };
    }

    /* ── SECONDARY ── */
    let bg = 'var(--card)';
    if (isPressed)      bg = 'color-mix(in srgb, var(--card) 90%, var(--foreground))';
    else if (isHovered) bg = 'color-mix(in srgb, var(--card) 95%, var(--foreground))';

    const shadows = ['var(--elevation-sm)', focusRing].filter(Boolean).join(', ');

    return {
      ...base,
      backgroundColor: bg,
      color: 'var(--secondary-foreground)',
      boxShadow: shadows || undefined,
    };
  };

  const DefaultIcon = icon || <Plus size={tokens.iconSize} />;

  return (
    <motion.div
      whileTap={disabled ? undefined : { scale: 0.93 }}
      className="inline-flex"
    >
      <button
        onClick={handleClick}
        disabled={disabled}
        onMouseEnter={() => setNaturalHovered(true)}
        onMouseLeave={() => { setNaturalHovered(false); setNaturalPressed(false); }}
        onMouseDown={() => setNaturalPressed(true)}
        onMouseUp={() => setNaturalPressed(false)}
        onFocus={() => setNaturalFocused(true)}
        onBlur={() => setNaturalFocused(false)}
        className={`
          relative overflow-hidden inline-flex items-center justify-center
          ${status === 'error' ? 'animate-shake' : ''}
          ${className}
        `}
        style={getStyles()}
        aria-label="Floating action button"
      >
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="flex items-center justify-center"
            >
              <Loader2 className="animate-spin" size={tokens.iconSize} />
            </motion.div>
          ) : status === 'success' ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              className="flex items-center justify-center"
            >
              <Check size={tokens.iconSize} />
            </motion.div>
          ) : status === 'error' ? (
            <motion.div
              key="error"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              className="flex items-center justify-center"
            >
              <AlertCircle size={tokens.iconSize} />
            </motion.div>
          ) : (
            <motion.span
              key="icon"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center justify-center"
            >
              {DefaultIcon}
            </motion.span>
          )}
        </AnimatePresence>
      </button>
    </motion.div>
  );
};