import React from "react";

interface ToastProps {
  message: string | null;
  onClose?: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <aside
      aria-label="Notification"
      className="fixed top-24 right-4 sm:right-6 z-[60] px-4 py-3 rounded-xl bg-white/95 border border-slate-200 text-[#0F172A] shadow-xl dark:bg-surface-container-high/95 backdrop-blur-md dark:border-primary/40 dark:text-primary text-xs font-code-terminal dark:shadow-2xl dark:shadow-black/60 flex items-center gap-2.5 animate-bounce-short"
    >
      <span className="material-symbols-outlined text-emerald-600 dark:text-primary text-[18px]">check_circle</span>
      <span className="text-[#0F172A] dark:text-on-surface">{message}</span>
      {onClose && (
        <button
          onClick={onClose}
          className="ml-2 text-slate-400 hover:text-[#0F172A] dark:text-on-surface-variant dark:hover:text-on-surface transition-colors"
          aria-label="Dismiss toast"
        >
          <span className="material-symbols-outlined text-[16px]">close</span>
        </button>
      )}
    </aside>
  );
};
