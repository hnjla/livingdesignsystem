import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Loader2, Check, AlertCircle, ChevronDown } from 'lucide-react';
import { usePlayground } from '../PlaygroundContext';

/**
 * PlaygroundIconButton
 * ────────────────────
 * 1:1 replica of the Eurocross design-system Icon Only button spec.
 *
 *  Variants : primary | secondary | tertiary
 *  Sizes    : xs | s | m | l
 *  States   : default -> hover -> focused -> pressed -> disabled
 *
 * Distinct from FAB: uses pill border-radius (--radius-button) instead of
 * circular, and shares the same height tokens as the text button family.
 * Width equals height to form a square-pill shape.
 *
 * Every visual value is pulled from CSS custom properties defined in
 * /src/styles/theme.css so the design system owner can update the
 * entire button family from one place.
 */

export type IconButtonVariant = 'primary' | 'secondary' | 'tertiary';
export type IconButtonSize = 'xs' | 's' | 'm' | 'l';

interface IconButtonProps {
  onClick?: () => void;
  className?: string;
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  icon?: React.ReactNode;
  'aria-label'?: string;
}

/* -- size -> CSS-var map ---------------------------------------- */
const sizeTokens: Record<IconButtonSize, { height: string; iconSize: number }> = {
  xs: { height: 'var(--btn-height-xs)', iconSize: 12 },
  s:  { height: 'var(--btn-height-s)',  iconSize: 14 },
  m:  { height: 'var(--btn-height-m)',  iconSize: 16 },
  l:  { height: 'var(--btn-height-l)',  iconSize: 18 },
};

export const PlaygroundIconButton: React.FC<IconButtonProps> = ({
  onClick,
  className = '',
  variant = 'primary',
  size = 'm',
  icon,
  'aria-label': ariaLabel,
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
    addLog(`IconButton [${variant}/${size}]: Interaction started`);

    setTimeout(() => {
      setLocalLoading(false);
      if (globalError) {
        setStatus('error');
        addLog(`IconButton [${variant}/${size}]: Error state triggered`);
        setTimeout(() => setStatus('idle'), 2000);
      } else {
        setStatus('success');
        addLog(`IconButton [${variant}/${size}]: Success confirmation`);
        setTimeout(() => setStatus('idle'), 2000);
      }
    }, 1500);

    onClick?.();
  }, [disabled, loading, globalError, addLog, variant, size, onClick]);

  /* -- Variant + state -> inline styles ----------------------- */
  const getStyles = (): React.CSSProperties => {
    const base: React.CSSProperties = {
      width: tokens.height,
      height: tokens.height,
      borderRadius: 'var(--radius-button)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      border: 'none',
      outline: 'none',
      padding: 0,
      transition:
        'background-color 180ms ease, color 180ms ease, border-color 180ms ease, box-shadow 180ms ease, opacity 180ms ease',
    };

    // Focus ring -- applied across all variants
    const focusRing = isFocused && !disabled
      ? '0 0 0 3px color-mix(in srgb, var(--ring) 40%, transparent)'
      : undefined;

    /* -- DISABLED (all variants) -- */
    if (disabled) {
      if (variant === 'primary') {
        return {
          ...base,
          backgroundColor: 'var(--muted)',
          color: 'var(--muted-foreground)',
          opacity: 0.6,
        };
      }
      if (variant === 'secondary') {
        return {
          ...base,
          backgroundColor: 'transparent',
          color: 'var(--muted-foreground)',
          border: 'var(--btn-border-width) solid var(--muted)',
          opacity: 0.6,
        };
      }
      // tertiary
      return {
        ...base,
        backgroundColor: 'transparent',
        color: 'var(--muted-foreground)',
        opacity: 0.6,
      };
    }

    /* -- Transient feedback states -- */
    if (status === 'error') {
      return {
        ...base,
        backgroundColor: variant === 'primary' ? 'var(--destructive)' : 'transparent',
        color: variant === 'primary' ? 'var(--destructive-foreground)' : 'var(--destructive)',
        border: variant === 'secondary' ? 'var(--btn-border-width) solid var(--destructive)' : 'none',
        boxShadow: focusRing,
      };
    }
    if (status === 'success') {
      return {
        ...base,
        backgroundColor: variant === 'primary'
          ? 'color-mix(in srgb, var(--primary) 85%, var(--foreground))'
          : 'transparent',
        color: variant === 'primary' ? 'var(--primary-foreground)' : 'var(--secondary-foreground)',
        border: variant === 'secondary' ? 'var(--btn-border-width) solid var(--secondary-foreground)' : 'none',
        boxShadow: focusRing,
      };
    }

    /* -- PRIMARY -- */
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

    /* -- SECONDARY -- */
    if (variant === 'secondary') {
      let bg = 'transparent';
      if (isPressed)      bg = 'color-mix(in srgb, var(--secondary-foreground) 12%, transparent)';
      else if (isHovered) bg = 'color-mix(in srgb, var(--secondary-foreground) 6%, transparent)';

      return {
        ...base,
        backgroundColor: bg,
        color: 'var(--secondary-foreground)',
        border: 'var(--btn-border-width) solid var(--secondary-foreground)',
        boxShadow: focusRing,
      };
    }

    /* -- TERTIARY -- */
    let bg = 'transparent';
    if (isPressed)      bg = 'color-mix(in srgb, var(--secondary-foreground) 10%, transparent)';
    else if (isHovered) bg = 'color-mix(in srgb, var(--secondary-foreground) 5%, transparent)';

    return {
      ...base,
      backgroundColor: bg,
      color: 'var(--secondary-foreground)',
      boxShadow: focusRing,
    };
  };

  const DefaultIcon = icon || <ChevronDown size={tokens.iconSize} />;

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
        aria-label={ariaLabel || 'Icon button'}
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