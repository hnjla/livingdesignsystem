import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Check, WifiOff, RefreshCcw, Filter } from 'lucide-react';
import { usePlayground } from '../PlaygroundContext';
import { DevModeWrapper } from '../DevModeWrapper';

const MOCK_DATA = [
  { id: '1', label: 'Option 1', priority: 2 },
  { id: '2', label: 'Option 2', priority: 5 },
  { id: '3', label: 'Option 3', priority: 1 },
  { id: '4', label: 'Option 4', priority: 3 },
  { id: '5', label: 'Option 5', priority: 4 },
];

export const PlaygroundDropdown: React.FC = () => {
  const { isNetworkFailure, isDisabled, isHighStress, componentState, addLog } = usePlayground();
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'alpha' | 'priority'>('alpha');
  const [naturalFocused, setNaturalFocused] = useState(false);
  const [naturalHovered, setNaturalHovered] = useState(false);

  /* ── Forced component-level state overrides ── */
  const isFocused  = componentState === 'focused' || (componentState === 'default' && naturalFocused);
  const isHovered  = componentState === 'hover'   || (componentState === 'default' && naturalHovered);

  const sortedData = [...MOCK_DATA].sort((a, b) => {
    if (sortBy === 'alpha') return a.label.localeCompare(b.label);
    return b.priority - a.priority;
  });

  const handleToggle = () => {
    if (isDisabled) return;
    setIsOpen(!isOpen);
    addLog(`Dropdown: ${!isOpen ? 'Opened' : 'Closed'}`);
  };

  const handleSelect = (id: string) => {
    const item = MOCK_DATA.find(i => i.id === id);
    setSelected(id);
    setIsOpen(false);
    addLog(`Dropdown: Selected "${item?.label}"`);
  };

  const toggleSort = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newSort = sortBy === 'alpha' ? 'priority' : 'alpha';
    setSortBy(newSort);
    addLog(`Dropdown: Sorting changed to ${newSort}`);
  };

  const selectedItem = MOCK_DATA.find(i => i.id === selected);

  return (
    <div
      className="relative w-full font-body flex flex-col"
      style={{ gap: '4px' }}
    >
      <div className="flex justify-between items-center">
        <label
          className="font-body transition-colors duration-150"
          style={{
            fontSize: isHighStress ? 'var(--text-base)' : 'var(--text-label)',
            fontWeight: isHighStress ? 'var(--font-weight-bold)' : 'var(--font-weight-medium)',
            color: 'var(--foreground)',
            fontFamily: 'var(--font-body)',
          }}
        >
          Title
        </label>
        <button 
          onClick={toggleSort}
          className="uppercase flex items-center gap-1 font-heading hover:underline"
          style={{
            fontSize: '10px',
            fontWeight: 'var(--font-weight-bold)',
            color: 'var(--primary)',
            padding: 0,
            border: 'none',
            background: 'none',
          }}
        >
          <Filter size={10} />
          Sort: {sortBy}
        </button>
      </div>

      <button
        onClick={handleToggle}
        disabled={isDisabled}
        onMouseEnter={() => setNaturalHovered(true)}
        onMouseLeave={() => setNaturalHovered(false)}
        onFocus={() => setNaturalFocused(true)}
        onBlur={() => { if (!isOpen) setNaturalFocused(false); }}
        className="w-full flex items-center transition-all duration-200"
        style={{
          borderWidth: isHighStress ? '2px' : '1px',
          borderStyle: 'solid',
          borderColor: isNetworkFailure
            ? 'var(--destructive)'
            : isFocused || isOpen
              ? 'var(--ring)'
              : isHovered
                ? 'color-mix(in srgb, var(--foreground) 40%, var(--border))'
                : 'var(--border)',
          borderRadius: 'var(--radius-sm)',
          backgroundColor: isNetworkFailure
            ? 'color-mix(in srgb, var(--destructive) 5%, var(--input-background))'
            : isDisabled
              ? 'var(--muted)'
              : 'var(--input-background)',
          cursor: isDisabled ? 'not-allowed' : 'pointer',
          boxShadow: (isFocused || isOpen) && !isNetworkFailure
            ? '0 0 0 3px color-mix(in srgb, var(--ring) 20%, transparent)'
            : undefined,
          padding: 0,
          outline: 'none',
          textAlign: 'left',
        }}
      >
        {/* Value / Placeholder */}
        <span
          className="flex-1 font-body"
          style={{
            padding: isHighStress ? '12px 12px' : '10px 12px',
            fontSize: isHighStress ? 'var(--text-base)' : 'var(--text-label)',
            fontWeight: 'var(--font-weight-regular)',
            fontFamily: 'var(--font-body)',
            color: !selected
              ? 'var(--muted-foreground)'
              : isDisabled
                ? 'var(--muted-foreground)'
                : 'var(--foreground)',
          }}
        >
          {selectedItem ? selectedItem.label : 'Select an option...'}
        </span>

        {/* Chevron icon — right */}
        <div
          className="flex items-center justify-center shrink-0 transition-transform duration-200"
          style={{
            paddingRight: '12px',
            color: 'var(--muted-foreground)',
          }}
        >
          <ChevronDown 
            size={isHighStress ? 20 : 16}
            style={{
              transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 200ms ease-in-out',
            }}
          />
        </div>
      </button>

      <AnimatePresence>
        {isOpen && !isNetworkFailure && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            className="absolute z-50 w-full"
            style={{ top: 'calc(100% + 6px)' }}
          >
            <div
              className="font-body"
              style={{
                backgroundColor: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-sm)',
                boxShadow: 'var(--elevation-sm)',
              }}
            >
              <DevModeWrapper componentId="dropdown-menu">
                <div className="max-h-60 overflow-y-auto overflow-x-hidden" style={{ borderRadius: 'var(--radius-sm)' }}>
                  {sortedData.map((item) => (
                    <DevModeWrapper key={item.id} componentId="dropdown-item">
                      <button
                        key={item.id}
                        onClick={() => handleSelect(item.id)}
                        className="w-full flex items-center justify-between p-3 text-left transition-colors font-body"
                        style={{
                          fontSize: 'var(--text-label)',
                          fontWeight: 'var(--font-weight-regular)',
                          backgroundColor: selected === item.id
                            ? 'color-mix(in srgb, var(--primary) 10%, var(--card))'
                            : undefined,
                          color: selected === item.id ? 'var(--primary)' : 'var(--foreground)',
                        }}
                        onMouseEnter={(e) => {
                          if (selected !== item.id) {
                            e.currentTarget.style.backgroundColor = 'var(--muted)';
                          }
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = selected === item.id
                            ? 'color-mix(in srgb, var(--primary) 10%, var(--card))'
                            : '';
                        }}
                      >
                        <span>{item.label}</span>
                        {selected === item.id && <Check size={16} />}
                      </button>
                    </DevModeWrapper>
                  ))}
                </div>
              </DevModeWrapper>
            </div>
          </motion.div>
        )}

        {isOpen && isNetworkFailure && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            className="absolute z-50 w-full"
            style={{ top: 'calc(100% + 6px)' }}
          >
            <div
              className="p-6 text-center font-body"
              style={{
                backgroundColor: 'var(--card)',
                border: '1px solid var(--destructive)',
                borderRadius: 'var(--radius-sm)',
                boxShadow: 'var(--elevation-sm)',
              }}
            >
              <div className="flex flex-col items-center gap-3">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center"
                  style={{
                    backgroundColor: 'color-mix(in srgb, var(--destructive) 10%, var(--card))',
                    color: 'var(--destructive)',
                  }}
                >
                  <WifiOff size={24} />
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
                    Connection Lost
                  </h4>
                  <p
                    className="mt-1 mb-0"
                    style={{
                      fontSize: 'var(--text-caption)',
                      fontWeight: 'var(--font-weight-regular)',
                      color: 'var(--muted-foreground)',
                    }}
                  >
                    Unable to load options from the server.
                  </p>
                </div>
                <button 
                  onClick={() => addLog('Dropdown: Retry clicked')}
                  className="flex items-center gap-2 font-body"
                  style={{
                    fontSize: 'var(--btn-font-s)',
                    fontWeight: 'var(--font-weight-bold)',
                    color: 'var(--secondary-foreground)',
                    border: 'var(--btn-border-width) solid var(--secondary-foreground)',
                    height: 'var(--btn-height-s)',
                    padding: '0 var(--btn-px-s)',
                    borderRadius: 'var(--radius-button)',
                    backgroundColor: 'transparent',
                    cursor: 'pointer',
                  }}
                >
                  <RefreshCcw size={14} />
                  Retry Connection
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};