import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';
import { usePlayground } from '../PlaygroundContext';

type AlertVariant = 'success' | 'warning' | 'error' | 'info';

export const PlaygroundAlert: React.FC = () => {
  const { isError, isNetworkFailure, addLog } = usePlayground();
  const [alerts, setAlerts] = useState<{ id: string; variant: AlertVariant; message: string }[]>([]);

  const removeAlert = (id: string) => {
    setAlerts(prev => prev.filter(a => a.id !== id));
  };

  useEffect(() => {
    if (isError) {
      const id = Math.random().toString(36).substr(2, 9);
      setAlerts(prev => [{ id, variant: 'error', message: 'Critical system validation failed' }, ...prev]);
      addLog('Alert: System error notification shown');
      
      const timer = setTimeout(() => removeAlert(id), 5000);
      return () => clearTimeout(timer);
    }
  }, [isError]);

  useEffect(() => {
    if (isNetworkFailure) {
      const id = Math.random().toString(36).substr(2, 9);
      setAlerts(prev => [{ id, variant: 'warning', message: 'Network unstable: Retrying connection...' }, ...prev]);
      addLog('Alert: Network instability warning shown');
      
      const timer = setTimeout(() => removeAlert(id), 5000);
      return () => clearTimeout(timer);
    }
  }, [isNetworkFailure]);

  /* 
   * Alert variant styles mapped entirely to design system CSS variables:
   * - success → --primary (brand affirmative action)
   * - warning → --accent (warm highlight)
   * - error → --destructive (critical)
   * - info → --ring (informational purple)
   */
  const getVariantStyles = (variant: AlertVariant): React.CSSProperties => {
    switch (variant) {
      case 'success':
        return {
          backgroundColor: 'color-mix(in srgb, var(--primary) 10%, var(--card))',
          borderColor: 'color-mix(in srgb, var(--primary) 40%, var(--border))',
          color: 'var(--primary)',
        };
      case 'warning':
        return {
          backgroundColor: 'color-mix(in srgb, var(--accent) 25%, var(--card))',
          borderColor: 'color-mix(in srgb, var(--accent) 60%, var(--border))',
          color: 'var(--accent-foreground)',
        };
      case 'error':
        return {
          backgroundColor: 'color-mix(in srgb, var(--destructive) 8%, var(--card))',
          borderColor: 'color-mix(in srgb, var(--destructive) 40%, var(--border))',
          color: 'var(--destructive)',
        };
      default: // info
        return {
          backgroundColor: 'color-mix(in srgb, var(--ring) 8%, var(--card))',
          borderColor: 'color-mix(in srgb, var(--ring) 30%, var(--border))',
          color: 'var(--ring)',
        };
    }
  };

  const getIcon = (variant: AlertVariant) => {
    switch (variant) {
      case 'success': return <CheckCircle2 size={18} />;
      case 'warning': return <AlertTriangle size={18} />;
      case 'error': return <AlertTriangle size={18} />;
      default: return <Info size={18} />;
    }
  };

  return (
    <div className="fixed top-6 right-6 z-[100] flex flex-col gap-3 w-[calc(100%-3rem)] sm:w-80 pointer-events-none">
      <AnimatePresence>
        {alerts.map((alert) => (
          <motion.div
            key={alert.id}
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
          >
            <div
              className="p-4 border flex gap-3 pointer-events-auto font-body"
              style={{
                ...getVariantStyles(alert.variant),
                borderRadius: 'var(--radius-card)',
                boxShadow: 'var(--elevation-sm)',
              }}
            >
              <div className="shrink-0">{getIcon(alert.variant)}</div>
              <div className="flex-1">
                <p
                  className="m-0 uppercase tracking-wider font-heading"
                  style={{
                    fontSize: 'var(--text-caption)',
                    fontWeight: 'var(--font-weight-bold)',
                  }}
                >
                  {alert.variant}
                </p>
                <p
                  className="mt-1 mb-0"
                  style={{
                    fontSize: 'var(--text-label)',
                    fontWeight: 'var(--font-weight-regular)',
                    lineHeight: 1.4,
                    color: 'var(--foreground)',
                  }}
                >
                  {alert.message}
                </p>
              </div>
              <button 
                onClick={() => removeAlert(alert.id)}
                className="shrink-0 opacity-50 hover:opacity-100 transition-opacity"
                style={{ color: 'inherit' }}
              >
                <X size={16} />
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};