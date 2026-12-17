import { createContext, useContext, useState, useCallback } from "react";
import { CheckCircle, XCircle, AlertTriangle, Info, X } from "../../components/icons/SiteIcons";

const ToastContext = createContext(null);

const icons = {
  success: CheckCircle,
  error: XCircle,
  warning: AlertTriangle,
  info: Info,
};

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = "info", duration = 4000) => {
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
    setToasts(prev => [...prev, { id, message, type }]);
    if (duration > 0) {
      setTimeout(() => {
        setToasts(prev => prev.filter(t => t.id !== id));
      }, duration);
    }
  }, []);

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <div style={{
        position: "fixed", top: "1rem", right: "1rem", zIndex: 10000,
        display: "flex", flexDirection: "column", gap: "0.5rem", maxWidth: "380px"
      }}>
        {toasts.map(toast => {
          const Icon = icons[toast.type];
          const color = `var(--color-${toast.type})`;
          return (
            <div key={toast.id} style={{
              background: `var(--color-${toast.type}-light)`, border: `1.5px solid ${color}`, borderRadius: "12px",
              padding: "12px 16px", display: "flex", alignItems: "center", gap: "10px",
              boxShadow: "0 4px 24px var(--palette-black-8)", animation: "slideInRight 0.3s ease"
            }}>
              <Icon size={18} style={{ color, flexShrink: 0 }} />
              <span style={{ flex: 1, fontSize: "0.875rem", color, fontWeight: 500 }}>{toast.message}</span>
              <button onClick={() => removeToast(toast.id)} style={{
                background: "none", border: "none", cursor: "pointer", padding: "2px", color, opacity: 0.6
              }} aria-label="Dismiss">
                <X size={14} />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}
