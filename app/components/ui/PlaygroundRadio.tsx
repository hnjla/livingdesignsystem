import React, { useState, useCallback } from 'react';
import { usePlayground } from '../PlaygroundContext';

interface RadioOption {
  value: string;
  label: string;
}

interface RadioGroupProps {
  name: string;
  options: RadioOption[];
  defaultValue?: string;
}

/**
 * PlaygroundRadio
 * ───────────────
 * Design-system radio button group matching the reference:
 *
 * Checked:
 *  • Default  → orange outer ring + orange inner dot (--primary)
 *  • Hover    → darker orange ring + dot (--secondary-foreground)
 *  • Focused  → orange ring + dot, purple square outline (--ring)
 *  • Pressed  → deep brown ring + dot (--chart-4)
 *
 * Unchecked:
 *  • Default  → light gray ring (--border), subtle inner dot
 *  • Hover    → medium gray ring + dot (--muted-foreground)
 *  • Focused  → light gray ring, purple square outline (--ring)
 *  • Pressed  → dark ring (--foreground)
 *
 * All colors from CSS custom-properties.
 */
export const PlaygroundRadio: React.FC<RadioGroupProps> = ({
  name,
  options,
  defaultValue,
}) => {
  const { isDisabled: globalDisabled, isHighStress, componentState, addLog } = usePlayground();
  const [selected, setSelected] = useState(defaultValue ?? '');

  const handleSelect = useCallback(
    (value: string) => {
      if (globalDisabled) return;
      setSelected(value);
      const opt = options.find((o) => o.value === value);
      addLog(`Radio "${name}": selected "${opt?.label ?? value}"`);
    },
    [globalDisabled, addLog, name, options],
  );

  return (
    <div
      role="radiogroup"
      aria-label={name}
      className="flex flex-col"
      style={{
        gap: isHighStress ? '14px' : '12px',
        opacity: globalDisabled ? 0.65 : 1,
      }}
    >
      {options.map((opt) => (
        <RadioItem
          key={opt.value}
          option={opt}
          name={name}
          checked={selected === opt.value}
          disabled={globalDisabled}
          highStress={isHighStress}
          onSelect={handleSelect}
        />
      ))}
    </div>
  );
};

/* ── Single radio item ─────────────────────────────────── */

interface RadioItemProps {
  option: RadioOption;
  name: string;
  checked: boolean;
  disabled: boolean;
  highStress: boolean;
  onSelect: (value: string) => void;
}

const RadioItem: React.FC<RadioItemProps> = ({
  option,
  name,
  checked,
  disabled,
  highStress,
  onSelect,
}) => {
  const { componentState } = usePlayground();
  const [naturalHovered, setNaturalHovered] = useState(false);
  const [naturalPressed, setNaturalPressed] = useState(false);
  const [naturalFocused, setNaturalFocused] = useState(false);

  /* ── Forced component-level state overrides ── */
  const isHovered = componentState === 'hover'   || (componentState === 'default' && naturalHovered);
  const isPressed = componentState === 'pressed' || (componentState === 'default' && naturalPressed);
  const isFocused = componentState === 'focused' || (componentState === 'default' && naturalFocused);

  const SIZE = highStress ? 28 : 24;
  const INNER_DOT = highStress ? 12 : 10;
  const INNER_DOT_UNCHECKED = highStress ? 8 : 6;
  const BORDER_W = 2;

  /* ── Ring (outer circle) color ── */
  const getRingColor = () => {
    if (disabled) return 'var(--muted)';
    if (checked) {
      if (isPressed) return 'var(--chart-4)';
      if (isHovered) return 'var(--secondary-foreground)';
      return 'var(--primary)';
    }
    // unchecked
    if (isPressed) return 'var(--foreground)';
    if (isHovered) return 'var(--muted-foreground)';
    return 'var(--border)';
  };

  /* ── Inner dot color ── */
  const getDotColor = () => {
    if (disabled) return checked ? 'var(--muted-foreground)' : 'var(--muted)';
    if (checked) {
      if (isPressed) return 'var(--chart-4)';
      if (isHovered) return 'var(--secondary-foreground)';
      return 'var(--primary)';
    }
    // unchecked — subtle dot
    if (isPressed) return 'var(--foreground)';
    if (isHovered) return 'var(--muted-foreground)';
    return 'var(--border)';
  };

  /* ── Focus outline ── */
  const getOutline = () => {
    if (isFocused && !disabled) return '2px solid var(--ring)';
    return '2px solid transparent';
  };

  const id = `radio-${name}-${option.value}`;

  return (
    <div
      className="inline-flex items-center"
      style={{
        gap: '10px',
        cursor: disabled ? 'not-allowed' : 'pointer',
      }}
    >
      {/* Hidden native radio */}
      <input
        type="radio"
        name={name}
        id={id}
        value={option.value}
        checked={checked}
        onChange={() => onSelect(option.value)}
        disabled={disabled}
        className="sr-only"
        onFocus={() => setNaturalFocused(true)}
        onBlur={() => setNaturalFocused(false)}
      />

      {/* ── Custom radio circle ── */}
      <div
        role="radio"
        aria-checked={checked}
        tabIndex={disabled ? -1 : 0}
        onClick={() => onSelect(option.value)}
        onKeyDown={(e) => {
          if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            onSelect(option.value);
          }
        }}
        onMouseEnter={() => setNaturalHovered(true)}
        onMouseLeave={() => { setNaturalHovered(false); setNaturalPressed(false); }}
        onMouseDown={() => { if (!disabled) setNaturalPressed(true); }}
        onMouseUp={() => setNaturalPressed(false)}
        onFocus={() => setNaturalFocused(true)}
        onBlur={() => setNaturalFocused(false)}
        className="relative shrink-0 flex items-center justify-center transition-all duration-150"
        style={{
          width: SIZE,
          height: SIZE,
          borderRadius: '50%',
          border: `${BORDER_W}px solid ${getRingColor()}`,
          backgroundColor: 'var(--input-background)',
          outline: getOutline(),
          outlineOffset: '2px',
          cursor: disabled ? 'not-allowed' : 'pointer',
        }}
      >
        {/* Inner dot */}
        <div
          className="transition-all duration-150"
          style={{
            width: checked ? INNER_DOT : INNER_DOT_UNCHECKED,
            height: checked ? INNER_DOT : INNER_DOT_UNCHECKED,
            borderRadius: '50%',
            backgroundColor: getDotColor(),
            opacity: !checked && !isHovered && !isPressed && !disabled ? 0.5 : 1,
          }}
        />
      </div>

      {/* Label */}
      <label
        htmlFor={id}
        className="select-none transition-colors duration-150"
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--text-label)',
          fontWeight: 'var(--font-weight-medium)',
          color: disabled ? 'var(--muted-foreground)' : 'var(--foreground)',
          cursor: disabled ? 'not-allowed' : 'pointer',
        }}
      >
        {option.label}
      </label>
    </div>
  );
};