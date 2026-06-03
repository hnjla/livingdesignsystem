import React, { useState, useRef, useCallback, useEffect } from 'react';
import { PlaygroundProvider } from './components/PlaygroundContext';
import { ControlPanel } from './components/ControlPanel';
import { ComponentStage } from './components/ComponentStage';
import { PlaygroundAlert } from './components/ui/PlaygroundAlert';
import { LogToggleButton } from './components/LogToggleButton';

/* Sidebar resize constraints */
const SIDEBAR_DEFAULT = 320;
const SIDEBAR_MIN = 240;
const SIDEBAR_MAX = 520;

const App: React.FC = () => {
  const [sidebarWidth, setSidebarWidth] = useState(SIDEBAR_DEFAULT);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const startWidth = useRef(SIDEBAR_DEFAULT);

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      isDragging.current = true;
      startX.current = e.clientX;
      startWidth.current = sidebarWidth;
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';
    },
    [sidebarWidth],
  );

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging.current) return;
      const delta = e.clientX - startX.current;
      const newWidth = Math.min(
        SIDEBAR_MAX,
        Math.max(SIDEBAR_MIN, startWidth.current + delta),
      );
      setSidebarWidth(newWidth);
    };

    const handleMouseUp = () => {
      if (!isDragging.current) return;
      isDragging.current = false;
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  return (
    <PlaygroundProvider>
      <div
        className="flex flex-col lg:flex-row h-screen w-full overflow-hidden"
        style={{ backgroundColor: 'var(--background)' }}
      >
        {/* Alerts Overlay */}
        <PlaygroundAlert />

        {/* Resizable Sidebar */}
        <div
          className="hidden lg:flex relative"
          style={{
            width: sidebarWidth,
            minWidth: SIDEBAR_MIN,
            maxWidth: SIDEBAR_MAX,
            flexShrink: 0,
            borderRight: '1px solid var(--sidebar-border)',
          }}
        >
          <ControlPanel />
          {/* Drag handle */}
          <div
            onMouseDown={handleMouseDown}
            className="absolute top-0 right-0 h-full flex items-center justify-center"
            style={{
              width: '8px',
              cursor: 'col-resize',
              zIndex: 10,
            }}
            onMouseEnter={(e) => {
              const dot = e.currentTarget.querySelector(
                '[data-sidebar-handle]',
              ) as HTMLElement | null;
              if (dot) dot.style.backgroundColor = 'var(--primary)';
            }}
            onMouseLeave={(e) => {
              if (isDragging.current) return;
              const dot = e.currentTarget.querySelector(
                '[data-sidebar-handle]',
              ) as HTMLElement | null;
              if (dot) dot.style.backgroundColor = 'var(--border)';
            }}
          >
            <div
              data-sidebar-handle
              className="h-8 rounded-full transition-colors duration-150"
              style={{
                width: '3px',
                backgroundColor: 'var(--border)',
              }}
            />
          </div>
        </div>

        {/* Mobile sidebar (no resize) */}
        <div className="lg:hidden">
          <ControlPanel />
        </div>

        {/* Main Simulation Area */}
        <ComponentStage />

        {/* Log toggle + panel */}
        <LogToggleButton />
      </div>

      {/* Shake animation keyframes and accessibility overrides */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-4px); }
          75% { transform: translateX(4px); }
        }
        .animate-shake {
          animation: shake 0.2s ease-in-out infinite;
        }
        
        /* ── Enhanced Text Size Overrides ── */
        .high-stress {
          --text-base: 20px;
          --text-label: 18px;
          --text-caption: 16px;
          --text-button: 20px;
          --font-weight-regular: 500;
          --font-weight-medium: 700;
        }
        .high-stress * {
          transition: none !important;
        }
        .high-stress main button, 
        .high-stress main input,
        .high-stress main textarea,
        .high-stress main .clickable {
          min-height: 56px !important;
          min-width: 56px !important;
        }

        /* ── High Contrast Overrides ── */
        .high-contrast {
          --foreground: rgba(0, 0, 0, 1);
          --muted-foreground: rgba(50, 50, 50, 1);
          --border: rgba(0, 0, 0, 0.6);
          --primary: rgba(190, 60, 0, 1);
          --primary-foreground: rgba(255, 255, 255, 1);
          --secondary-foreground: rgba(160, 50, 0, 1);
          --card: rgba(255, 255, 255, 1);
          --card-foreground: rgba(0, 0, 0, 1);
          --input-background: rgba(255, 255, 255, 1);
          --muted: rgba(210, 210, 210, 1);
          --accent: rgba(255, 200, 120, 1);
          --accent-foreground: rgba(0, 0, 0, 1);
          --ring: rgba(0, 0, 180, 1);
        }
        .high-contrast.dark {
          --foreground: rgba(255, 255, 255, 1);
          --muted-foreground: rgba(220, 220, 220, 1);
          --border: rgba(255, 255, 255, 0.6);
          --primary: rgba(120, 200, 255, 1);
          --primary-foreground: rgba(0, 0, 0, 1);
          --secondary-foreground: rgba(140, 210, 255, 1);
          --card: rgba(10, 10, 10, 1);
          --card-foreground: rgba(255, 255, 255, 1);
          --input-background: rgba(15, 15, 15, 1);
          --muted: rgba(50, 50, 50, 1);
          --accent: rgba(40, 40, 40, 1);
          --accent-foreground: rgba(255, 255, 255, 1);
          --ring: rgba(140, 210, 255, 1);
          --background: rgba(0, 0, 0, 1);
          --sidebar: rgba(5, 5, 5, 1);
          --sidebar-foreground: rgba(255, 255, 255, 1);
          --sidebar-border: rgba(255, 255, 255, 0.4);
          --sidebar-primary: rgba(120, 200, 255, 1);
          --sidebar-primary-foreground: rgba(0, 0, 0, 1);
        }
        .high-contrast main button,
        .high-contrast main input,
        .high-contrast main textarea {
          border-width: 2px !important;
        }
      `,
        }}
      />
    </PlaygroundProvider>
  );
};

export default App;