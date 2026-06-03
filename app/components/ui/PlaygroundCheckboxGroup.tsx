import React, { useState, useCallback } from 'react';
import { usePlayground } from '../PlaygroundContext';

/**
 * PlaygroundCheckboxGroup
 * ───────────────────────
 * A 2-column grid of selectable checkbox items, each rendered inside
 * a bordered rounded card. Matches the Figma "Checkbox group" spec:
 *
 *  ┌──────────────────────────────────────┐
 *  │  Label                                │
 *  │  ┌──────────┐  ┌──────────┐          │
 *  │  │ ☐ Title  │  │ ☐ Title  │          │
 *  │  └──────────┘  └──────────┘          │
 *  │  ┌──────────┐  ┌──────────┐          │
 *  │  │ ☐ Title  │  │ ☐ Title  │          │
 *  │  └──────────┘  └──────────┘          │
 *  │  ┌──────────┐  ┌──────────┐          │
 *  │  │ ☐ Title  │  │ ☐ Title  │          │
 *  │  └──────────┘  └──────────┘          │
 *  │  Helper                      0/120   │
 *  └──────────────────────────────────────┘
 *
 * All colours, radii, spacing and typography derived from CSS variables.
 */

export interface CheckboxGroupOption {
  id: string;
  label: string;
}

interface PlaygroundCheckboxGroupProps {
  /** Label shown above the grid */
  label?: string;
  /** Options to render as checkbox items */
  options?: CheckboxGroupOption[];
  /** Number of grid columns */
  columns?: 2 | 3;
  /** Helper text shown below the grid */
  helperText?: string;
  /** Max selectable items (used for counter display) */
  maxCount?: number;
}

const DEFAULT_OPTIONS: CheckboxGroupOption[] = [
  { id: 'cbg-1', label: 'Title' },
  { id: 'cbg-2', label: 'Title' },
  { id: 'cbg-3', label: 'Title' },
  { id: 'cbg-4', label: 'Title' },
  { id: 'cbg-5', label: 'Title' },
  { id: 'cbg-6', label: 'Title' },
];

export const PlaygroundCheckboxGroup: React.FC<PlaygroundCheckboxGroupProps> = ({
  label = 'Label',
  options = DEFAULT_OPTIONS,
  columns = 2,
  helperText = 'Helper',
  maxCount = 120,
}) => {
  const {
    isDisabled,
    isLoading,
    isError,
    componentState,
    addLog,
    inputLabel,
    inputHelperText,
  } = usePlayground();

  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pressedId, setPressedId] = useState<string | null>(null);
  const [focusedId, setFocusedId] = useState<string | null>(null);

  const displayLabel = inputLabel || label;
  const displayHelper = inputHelperText || helperText;

  const handleToggle = useCallback(
    (id: string) => {
      if (isDisabled || isLoading) return;
      setSelectedIds((prev) => {
        const next = new Set(prev);
        if (next.has(id)) {
          next.delete(id);
          addLog(`CheckboxGroup "${id}": unchecked`);
        } else {
          next.add(id);
          addLog(`CheckboxGroup "${id}": checked`);
        }
        return next;
      });
    },
    [isDisabled, isLoading, addLog],
  );

  /* ── Resolve per-item visual state ── */
  const getItemState = (id: string) => {
    if (componentState !== 'default') return componentState;
    if (pressedId === id) return 'pressed';
    if (focusedId === id) return 'focused';
    if (hoveredId === id) return 'hover';
    return 'default';
  };

  /* ── Item border colour ── */
  const getItemBorder = (id: string): string => {
    const state = getItemState(id);
    const selected = selectedIds.has(id);
    if (isDisabled) return '1px solid var(--muted)';
    if (state === 'focused') return '2px solid var(--ring)';
    if (selected) return '2px solid var(--primary)';
    if (state === 'pressed') return '2px solid var(--primary)';
    if (state === 'hover') return '1px solid var(--foreground)';
    return '1px solid var(--border)';
  };

  /* ── Checkbox box colours ── */
  const getCheckboxBg = (id: string): string => {
    const selected = selectedIds.has(id);
    if (isDisabled) return selected ? 'var(--muted)' : 'var(--input-background)';
    if (selected) {
      const state = getItemState(id);
      if (state === 'pressed') return 'var(--chart-4)';
      if (state === 'hover') return 'var(--secondary-foreground)';
      return 'var(--primary)';
    }
    return 'var(--input-background)';
  };

  const getCheckboxBorder = (id: string): string => {
    const selected = selectedIds.has(id);
    if (isDisabled) return selected ? '2px solid transparent' : '2px solid var(--muted)';
    if (selected) return '2px solid transparent';
    const state = getItemState(id);
    if (state === 'pressed') return '2px solid var(--foreground)';
    if (state === 'hover') return '2px solid var(--muted-foreground)';
    return '2px solid var(--border)';
  };

  /* ── Loading skeleton ── */
  if (isLoading) {
    return (
      <div style={{ width: '100%' }}>
        <div
          className="animate-pulse"
          style={{
            height: '16px',
            width: '60px',
            borderRadius: 'var(--radius-checkbox)',
            backgroundColor: 'var(--muted)',
            marginBottom: 'var(--spacing-sm)',
          }}
        />
        <div
          className="animate-pulse"
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${columns}, 1fr)`,
            gap: 'var(--spacing-sm)',
          }}
        >
          {options.map((opt) => (
            <div
              key={opt.id}
              style={{
                height: '44px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'var(--muted)',
              }}
            />
          ))}
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: 'var(--spacing-xs)',
          }}
        >
          <div
            style={{
              height: '14px',
              width: '40px',
              borderRadius: 'var(--radius-checkbox)',
              backgroundColor: 'var(--muted)',
            }}
          />
          <div
            style={{
              height: '14px',
              width: '30px',
              borderRadius: 'var(--radius-checkbox)',
              backgroundColor: 'var(--muted)',
            }}
          />
        </div>
      </div>
    );
  }

  const CHECKBOX_SIZE = 20;
  const ICON_SIZE = 14;

  return (
    <div style={{ width: '100%', fontFamily: 'var(--font-body)' }}>
      {/* ── Label ── */}
      <label
        style={{
          display: 'block',
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--text-label)',
          fontWeight: 'var(--font-weight-medium)',
          color: isDisabled ? 'var(--muted-foreground)' : 'var(--foreground)',
          marginBottom: 'var(--spacing-sm)',
        }}
      >
        {displayLabel}
      </label>

      {/* ── Grid ── */}
      <div
        role="group"
        aria-label={displayLabel}
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${columns}, 1fr)`,
          gap: 'var(--spacing-sm)',
          width: '100%',
        }}
      >
        {options.map((opt) => {
          const selected = selectedIds.has(opt.id);
          const state = getItemState(opt.id);
          const needsInset = state === 'focused' || state === 'pressed' || selected;

          return (
            <button
              key={opt.id}
              type="button"
              disabled={isDisabled}
              onClick={() => handleToggle(opt.id)}
              onMouseEnter={() => setHoveredId(opt.id)}
              onMouseLeave={() => {
                setHoveredId(null);
                setPressedId(null);
              }}
              onMouseDown={() => {
                if (!isDisabled) setPressedId(opt.id);
              }}
              onMouseUp={() => setPressedId(null)}
              onFocus={() => setFocusedId(opt.id)}
              onBlur={() => setFocusedId(null)}
              aria-pressed={selected}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--spacing-sm)',
                padding: '10px 12px',
                backgroundColor: isDisabled
                  ? 'var(--muted)'
                  : selected
                    ? 'var(--card)'
                    : 'var(--input-background)',
                border: getItemBorder(opt.id),
                borderRadius: 'var(--radius-sm)',
                cursor: isDisabled ? 'not-allowed' : 'pointer',
                opacity: isDisabled ? 0.5 : 1,
                transition:
                  'border-color 150ms ease, background-color 150ms ease',
                fontFamily: 'var(--font-body)',
                textAlign: 'left',
                outline: 'none',
                /* Compensate for border width change (1px → 2px) */
                margin: needsInset && !isDisabled ? '-1px' : undefined,
              }}
            >
              {/* ── Checkbox indicator ── */}
              <span
                aria-hidden="true"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  width: CHECKBOX_SIZE,
                  height: CHECKBOX_SIZE,
                  borderRadius: 'var(--radius-checkbox)',
                  backgroundColor: getCheckboxBg(opt.id),
                  border: getCheckboxBorder(opt.id),
                  transition: 'background-color 150ms ease, border-color 150ms ease',
                }}
              >
                {selected && (
                  <svg
                    width={ICON_SIZE}
                    height={ICON_SIZE}
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{ display: 'block' }}
                  >
                    <path
                      d="M3.5 8.5L6.5 11.5L12.5 4.5"
                      stroke={
                        isDisabled
                          ? 'var(--muted-foreground)'
                          : 'var(--primary-foreground)'
                      }
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </span>

              {/* ── Item label ── */}
              <span
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 'var(--text-label)',
                  fontWeight: 'var(--font-weight-regular)',
                  lineHeight: 1.5,
                  color: isDisabled
                    ? 'var(--muted-foreground)'
                    : 'var(--foreground)',
                }}
              >
                {opt.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* ── Helper row ── */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: 'var(--spacing-xs)',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'var(--text-caption)',
            fontWeight: 'var(--font-weight-regular)',
            lineHeight: 1.5,
            color: isError
              ? 'var(--destructive)'
              : isDisabled
                ? 'var(--muted)'
                : 'var(--muted-foreground)',
          }}
        >
          {isError ? 'Select at least one option' : displayHelper}
        </span>
        <span
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'var(--text-caption)',
            fontWeight: 'var(--font-weight-regular)',
            lineHeight: 1.5,
            color: isDisabled ? 'var(--muted)' : 'var(--muted-foreground)',
          }}
        >
          {selectedIds.size}/{maxCount}
        </span>
      </div>
    </div>
  );
};
