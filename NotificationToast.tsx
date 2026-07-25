import React from 'react';

export interface ToastMessage {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface NotificationToastProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const NotificationToast: React.FC<NotificationToastProps> = ({ toasts, onDismiss }) => {
  if (!toasts.length) return null;

  return (
    <div className="fixed bottom-20 md:bottom-6 left-6 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`pointer-events-auto p-4 rounded-xl shadow-2xl border flex items-start gap-3 backdrop-blur-md animate-in slide-in-from-bottom-5 duration-300 ${
            toast.type === 'success'
              ? 'bg-[#171c22]/95 border-[#00a665] text-[#44e092]'
              : toast.type === 'error'
              ? 'bg-[#171c22]/95 border-[#93000a] text-[#ffb4ab]'
              : 'bg-[#171c22]/95 border-[#4b8eff] text-[#adc6ff]'
          }`}
        >
          <span className="material-symbols-outlined text-xl shrink-0">
            {toast.type === 'success' ? 'check_circle' : toast.type === 'error' ? 'error' : 'info'}
          </span>

          <div className="flex-1 overflow-hidden">
            <h4 className="font-bold text-xs text-white leading-tight mb-0.5">{toast.title}</h4>
            <p className="text-[11px] text-[#c1c6d7] leading-snug">{toast.message}</p>
          </div>

          <button
            onClick={() => onDismiss(toast.id)}
            className="text-[#8b90a0] hover:text-white transition-colors"
          >
            <span className="material-symbols-outlined text-base">close</span>
          </button>
        </div>
      ))}
    </div>
  );
};
