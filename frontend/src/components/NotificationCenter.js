import React, { useEffect } from 'react';
import { useNotifications } from '../context/NotificationContext';
import './NotificationCenter.css';

export default function NotificationCenter() {
  const { toasts, dismissToast } = useNotifications();

  useEffect(() => {
    if (!toasts.length) return undefined;
    const timers = toasts.map((t) => setTimeout(() => dismissToast(t.id), 5000));
    return () => timers.forEach((timer) => clearTimeout(timer));
  }, [toasts, dismissToast]);

  return (
    <div className="notification-center" aria-live="polite" aria-atomic="false">
      {toasts.map((n) => (
        <div key={n.id} className={`notification-toast type-${n.type}`}>
          <div>
            <strong>{n.title}</strong>
            {n.message && <p>{n.message}</p>}
          </div>
          <button type="button" onClick={() => dismissToast(n.id)} aria-label="Dismiss notification">
            x
          </button>
        </div>
      ))}
    </div>
  );
}
