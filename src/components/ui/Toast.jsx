import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import useStore from '../../store/useStore';

const ICONS = {
  success: <CheckCircle2 className="text-accent-green" size={20} />,
  warning: <AlertCircle className="text-accent-gold" size={20} />,
  error: <AlertCircle className="text-red-500" size={20} />,
  info: <Info className="text-accent-cyan" size={20} />
};

export default function ToastContainer() {
  const { ui: { toasts }, removeToast } = useStore();

  return (
    <div className="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-50 flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
            className="pointer-events-auto flex items-center gap-3 glass-card px-4 py-3 min-w-[300px] shadow-lg border-l-4"
            style={{ 
              borderLeftColor: 
                toast.type === 'success' ? '#4ade80' : 
                toast.type === 'error' ? '#ef4444' : 
                toast.type === 'warning' ? '#fbbf24' : '#22d3ee' 
            }}
          >
            {ICONS[toast.type || 'info']}
            <p className="flex-1 font-medium text-sm text-warm-100">{toast.message}</p>
            <button onClick={() => removeToast(toast.id)} className="text-warm-200 hover:text-white">
              <X size={16} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
