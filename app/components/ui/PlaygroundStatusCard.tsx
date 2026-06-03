import React, { useState } from 'react';
import { WifiOff } from 'lucide-react';
import { usePlayground } from '../PlaygroundContext';

interface StatusCardProps {
  title: string;
  description: string;
  status: 'active' | 'completed' | 'error';
  time: string;
}

export const PlaygroundStatusCard: React.FC<StatusCardProps> = ({ title, description, status, time }) => {
  const { isLoading, isNetworkFailure, isDisabled, componentState } = usePlayground();
  const [naturalFocused, setNaturalFocused] = useState(false);
  const [naturalHovered, setNaturalHovered] = useState(false);

  /* ── Forced component-level state overrides ── */
  const isFocused = componentState === 'focused' || (componentState === 'default' && naturalFocused);
  const isHovered = componentState === 'hover' || (componentState === 'default' && naturalHovered);

  /* ── Focus ring style helper ── */
  const focusStyles: React.CSSProperties = isFocused && !isDisabled
    ? {
        outline: '2px solid var(--ring)',
        outlineOffset: '2px',
        boxShadow: '0 0 0 3px color-mix(in srgb, var(--ring) 20%, transparent)',
      }
    : {
        outline: '2px solid transparent',
        outlineOffset: '2px',
      };

  if (isLoading) {
    return (
      <div
        tabIndex={0}
        onFocus={() => setNaturalFocused(true)}
        onBlur={() => setNaturalFocused(false)}
        onMouseEnter={() => setNaturalHovered(true)}
        onMouseLeave={() => setNaturalHovered(false)}
        className="w-full p-4 animate-pulse"
        style={{
          borderRadius: 'var(--radius-card)',
          border: '1px solid',
          borderColor: isFocused ? 'var(--ring)' : isHovered ? 'var(--foreground)' : 'var(--border)',
          backgroundColor: 'var(--card)',
          transition: 'border-color 180ms ease, box-shadow 180ms ease',
          ...focusStyles,
        }}
      >
        <div className="flex gap-4">
          <div
            className="w-10 h-10 rounded-full shrink-0"
            style={{ backgroundColor: 'var(--muted)' }}
          />
          <div className="flex-1 space-y-2 py-1">
            <div className="h-4 rounded w-3/4" style={{ backgroundColor: 'var(--muted)' }} />
            <div className="h-3 rounded w-full" style={{ backgroundColor: 'var(--muted)' }} />
          </div>
        </div>
      </div>
    );
  }

  if (isNetworkFailure) {
    return (
      <div
        tabIndex={0}
        onFocus={() => setNaturalFocused(true)}
        onBlur={() => setNaturalFocused(false)}
        onMouseEnter={() => setNaturalHovered(true)}
        onMouseLeave={() => setNaturalHovered(false)}
        className="w-full p-4 relative overflow-hidden group"
        style={{
          borderRadius: 'var(--radius-card)',
          border: '1px solid',
          borderColor: isFocused
            ? 'var(--ring)'
            : isHovered
              ? 'var(--destructive)'
              : 'color-mix(in srgb, var(--destructive) 30%, transparent)',
          backgroundColor: 'color-mix(in srgb, var(--destructive) 5%, var(--card))',
          transition: 'border-color 180ms ease, box-shadow 180ms ease',
          ...focusStyles,
        }}
      >
        <div className="flex gap-4">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
            style={{
              backgroundColor: 'color-mix(in srgb, var(--destructive) 10%, var(--card))',
              color: 'var(--destructive)',
            }}
          >
            <WifiOff size={20} />
          </div>
          <div>
            <h4
              className="m-0 font-heading"
              style={{
                fontSize: 'var(--text-label)',
                fontWeight: 'var(--font-weight-bold)',
                color: 'var(--destructive)',
              }}
            >
              Network Error
            </h4>
            <p
              className="mt-1 mb-0"
              style={{
                fontSize: 'var(--text-caption)',
                fontWeight: 'var(--font-weight-regular)',
                color: 'var(--muted-foreground)',
              }}
            >
              Connection timed out. Please try again.
            </p>
          </div>
        </div>
        <div className="absolute top-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            className="uppercase font-heading"
            style={{
              fontSize: '10px',
              fontWeight: 'var(--font-weight-bold)',
              color: 'var(--destructive)',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return null;
};