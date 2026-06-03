import React, { useState, useCallback } from 'react';
import { usePlayground } from '../PlaygroundContext';

interface CheckboxProps {
  label?: string;
  defaultChecked?: boolean;
}

/**
 * PlaygroundCheckbox
 * ──────────────────
 * Design-system checkbox matching the reference:
 *
 * Checked states:
 *  • Default  → orange bg (--primary), white ✓
 *  • Hover    → darker orange (--secondary-foreground), white ✓
 *  • Focused  → orange bg, purple ring (--ring)
 *  • Pressed  → deepest brown (--chart-4), white ✓
 *
 * Unchecked states:
 *  • Default  → white bg, light border (--border)
 *  • Hover    → white bg, medium-gray border (--muted-foreground)
 *  • Focused  → white bg, purple ring (--ring)
 *  • Pressed  → white bg, dark border (--foreground)
 *
 * All colors from CSS custom-properties.
 */
export const PlaygroundCheckbox: React.FC<CheckboxProps> = ({
  label,
  defaultChecked = false,
}) => {
  const { isDisabled: globalDisabled, isHighStress, componentState, addLog } = usePlayground();

  const [checked, setChecked] = useState(defaultChecked);
  const [naturalHovered, setNaturalHovered] = useState(false);
  const [naturalPressed, setNaturalPressed] = useState(false);
  const [naturalFocused, setNaturalFocused] = useState(false);

  /* ── Forced component-level state overrides ── */
  const isHovered = componentState === 'hover'   || (componentState === 'default' && naturalHovered);
  const isPressed = componentState === 'pressed' || (componentState === 'default' && naturalPressed);
  const isFocused = componentState === 'focused' || (componentState === 'default' && naturalFocused);

  const SIZE = isHighStress ? 28 : 24;
  const ICON_SIZE = isHighStress ? 18 : 16;

  /* ── Background color ── */
  const getBg = () => {
    if (globalDisabled) {
      return checked ? 'var(--muted)' : 'var(--input-background)';
    }
    if (checked) {
      if (isPressed) return 'var(--chart-4)';
      if (isHovered) return 'var(--secondary-foreground)';
      return 'var(--primary)';
    }
    return 'var(--input-background)';
  };

  /* ── Border ── */
  const getBorder = () => {
    if (globalDisabled) {
      return checked ? '2px solid transparent' : '2px solid var(--muted)';
    }
    if (checked) return '2px solid transparent';
    // unchecked
    if (isPressed) return '2px solid var(--foreground)';
    if (isHovered) return '2px solid var(--muted-foreground)';
    return '2px solid var(--border)';
  };

  /* ── Focus ring ── */
  const getOutline = () => {
    if (isFocused && !globalDisabled) {
      return '2px solid var(--ring)';
    }
    return '2px solid transparent';
  };

  const handleToggle = useCallback(() => {
    if (globalDisabled) return;
    const next = !checked;
    setChecked(next);
    addLog(`Checkbox: ${next ? 'checked' : 'unchecked'}`);
  }, [globalDisabled, addLog, checked]);

  return (
    <div
      className="inline-flex items-center"
      style={{
        gap: '10px',
        opacity: globalDisabled ? 0.65 : 1,
        cursor: globalDisabled ? 'not-allowed' : 'pointer',
      }}
    >
      {/* Hidden native checkbox */}
      <input
        type="checkbox"
        checked={checked}
        onChange={handleToggle}
        disabled={globalDisabled}
        className="sr-only peer"
        id={label ? `checkbox-${label}` : undefined}
        onFocus={() => setNaturalFocused(true)}
        onBlur={() => setNaturalFocused(false)}
      />

      {/* ── Custom checkbox box ── */}
      <div
        role="checkbox"
        aria-checked={checked}
        tabIndex={globalDisabled ? -1 : 0}
        onClick={handleToggle}
        onKeyDown={(e) => {
          if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            handleToggle();
          }
        }}
        onMouseEnter={() => setNaturalHovered(true)}
        onMouseLeave={() => { setNaturalHovered(false); setNaturalPressed(false); }}
        onMouseDown={() => { if (!globalDisabled) setNaturalPressed(true); }}
        onMouseUp={() => setNaturalPressed(false)}
        onFocus={() => setNaturalFocused(true)}
        onBlur={() => setNaturalFocused(false)}
        className="relative shrink-0 flex items-center justify-center transition-all duration-150"
        style={{
          width: SIZE,
          height: SIZE,
          borderRadius: 'var(--radius-checkbox)',
          backgroundColor: getBg(),
          border: getBorder(),
          outline: getOutline(),
          outlineOffset: '2px',
          cursor: globalDisabled ? 'not-allowed' : 'pointer',
        }}
      >
        {/* ── Checkmark SVG ── */}
        {checked && (
          <svg
            width={ICON_SIZE}
            height={ICON_SIZE}
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3.5 8.5L6.5 11.5L12.5 4.5"
              stroke={globalDisabled ? 'var(--muted-foreground)' : 'var(--primary-foreground)'}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>

      {/* Optional label */}
      {label && (
        <label
          htmlFor={`checkbox-${label}`}
          className="select-none transition-colors duration-150"
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'var(--text-label)',
            fontWeight: 'var(--font-weight-medium)',
            color: globalDisabled ? 'var(--muted-foreground)' : 'var(--foreground)',
            cursor: globalDisabled ? 'not-allowed' : 'pointer',
          }}
        >
          {label}
        </label>
      )}
    </div>
  );
};