import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { CheckCircle, XCircle, Info, X } from 'lucide-react';

// ─── Toast Context ────────────────────────────────────────────────────────────
const ToastContext = createContext(null);

let toastId = 0;

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback(({ message, type = 'info', duration = 3500 }) => {
    const id = ++toastId;
    setToasts((prev) => [...prev, { id, message, type, hiding: false }]);
    setTimeout(() => {
      // Start hide animation
      setToasts((prev) => prev.map((t) => t.id === id ? { ...t, hiding: true } : t));
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 260);
    }, duration);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.map((t) => t.id === id ? { ...t, hiding: true } : t));
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 260);
  }, []);

  const toast = {
    success: (message, opts) => addToast({ message, type: 'success', ...opts }),
    error:   (message, opts) => addToast({ message, type: 'error',   ...opts }),
    info:    (message, opts) => addToast({ message, type: 'info',    ...opts }),
  };

  return (
    <ToastContext.Provider value={toast}>
      {children}
      {/* Toast Container */}
      <div className="toast-container">
        {toasts.map((t) => (
          <ToastItem key={t.id} toast={t} onRemove={removeToast} />
        ))}
      </div>
    </ToastContext.Provider>
  );
};

// ─── Single Toast Item ────────────────────────────────────────────────────────
const ICONS = {
  success: <CheckCircle size={17} />,
  error:   <XCircle size={17} />,
  info:    <Info size={17} />,
};

const ToastItem = ({ toast, onRemove }) => (
  <div className={`toast ${toast.type} ${toast.hiding ? 'hiding' : ''}`}>
    {ICONS[toast.type]}
    <span style={{ flex: 1, fontSize: 14 }}>{toast.message}</span>
    <button
      onClick={() => onRemove(toast.id)}
      style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '2px', lineHeight: 1, opacity: 0.6 }}
    >
      <X size={14} />
    </button>
  </div>
);

// ─── Hook ─────────────────────────────────────────────────────────────────────
export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within <ToastProvider>');
  return ctx;
};
