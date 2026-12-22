import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, BellRing, CheckCircle2, Siren, X } from 'lucide-react';
import { ToastVariant, useToast } from '@/contexts/ToastContext';

function getToastStyles(variant: ToastVariant) {
  switch (variant) {
    case 'success':
      return {
        border: 'border-[#16A34A] bg-gradient-to-r from-emerald-50 to-teal-50 text-[#0F172A]',
        icon: <CheckCircle2 className="h-6 w-6 shrink-0 text-[#16A34A]" />,
      };
    case 'warning':
      return {
        border: 'border-[#F59E0B] bg-gradient-to-r from-amber-50 to-orange-50 text-[#0F172A]',
        icon: <AlertTriangle className="h-6 w-6 shrink-0 text-amber-700" />,
      };
    case 'danger':
      return {
        border: 'border-[#DC2626] bg-gradient-to-r from-rose-50 to-red-50 text-[#0F172A]',
        icon: <Siren className="h-6 w-6 shrink-0 text-[#DC2626]" />,
      };
    default:
      return {
        border: 'border-[#7C3AED] bg-gradient-to-r from-[#EDE9FE] to-[#E0F2FE] text-[#0F172A]',
        icon: <BellRing className="h-6 w-6 shrink-0 text-[#7C3AED]" />,
      };
  }
}

export const NotificationToastStack: React.FC = () => {
  const { toasts, dismissToast } = useToast();

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed right-3 top-24 z-50 flex w-[92vw] max-w-md flex-col gap-3 sm:right-6"
    >
      <AnimatePresence>
        {toasts.map((toast) => {
          const style = getToastStyles(toast.variant);
          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 40, scale: 0.94 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, scale: 0.94 }}
              transition={{ duration: 0.25 }}
              className={`pointer-events-auto cs-glass cs-hc-surface flex items-start justify-between gap-3 rounded-2xl border-2 p-4 shadow-2xl ${style.border}`}
            >
              <div className="flex items-start gap-3">
                {style.icon}
                <div>
                  <p className="cs-body font-extrabold">{toast.title}</p>
                  {toast.description && (
                    <p className="cs-sm font-medium text-slate-700">{toast.description}</p>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Close notification"
                className="rounded-xl p-1.5 text-slate-600 hover:bg-black/10 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
