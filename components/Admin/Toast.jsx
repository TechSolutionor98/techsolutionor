'use client';
import { useEffect } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

const STYLES = {
  success: { bg: '#34953C', Icon: CheckCircle2 },
  error: { bg: '#dc2626', Icon: AlertCircle },
  info: { bg: '#20507C', Icon: Info },
};

/**
 * Floating toast notification. Renders nothing when `message` is empty.
 * Usage: <Toast message={toast?.message} type={toast?.type} onClose={() => setToast(null)} />
 */
export default function Toast({ message, type = 'success', duration = 5000, onClose }) {
  useEffect(() => {
    if (!message || !duration) return;
    const timer = setTimeout(() => onClose && onClose(), duration);
    return () => clearTimeout(timer);
  }, [message, type, duration, onClose]);

  if (!message) return null;
  const { bg, Icon } = STYLES[type] || STYLES.info;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-6 right-6 z-[100] flex items-start gap-3 px-4 py-3 rounded-xl shadow-xl text-sm font-semibold text-white max-w-sm"
      style={{ background: bg }}
    >
      <Icon size={18} className="mt-0.5 shrink-0" />
      <span className="leading-5">{message}</span>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss notification"
          className="ml-1 opacity-80 hover:opacity-100"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}
