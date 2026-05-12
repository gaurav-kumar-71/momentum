import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

export default function HabitCheckbox({ checked, onChange, color = '#4ade80' }) {
  return (
    <motion.button
      whileTap={{ scale: 0.85 }}
      onClick={onChange}
      className={`relative w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-300 ${
        checked ? '' : 'bg-white/5 border border-white/10 hover:border-white/30'
      }`}
      style={{ backgroundColor: checked ? color : undefined }}
    >
      {checked && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
        >
          <Check className="text-white" size={18} strokeWidth={3} />
        </motion.div>
      )}
    </motion.button>
  );
}
