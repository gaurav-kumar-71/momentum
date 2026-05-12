import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import useStore from '../store/useStore';
import { useHabits } from '../hooks/useHabits';
import HabitList from '../components/habits/HabitList';
import Button from '../components/ui/Button';
import { getTodayStr } from '../utils/dateUtils';

export default function Habits() {
  const { openModal } = useStore();
  const { habits } = useHabits();
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className="space-y-6 relative h-full pb-20"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-heading font-bold text-white mb-1">All Habits</h1>
          <p className="text-warm-200">You are tracking {habits.length} habits.</p>
        </div>
        <Button onClick={() => openModal()} className="hidden md:flex gap-2">
          <Plus size={18} /> Add Habit
        </Button>
      </div>

      <HabitList habits={habits} dateStr={getTodayStr()} emptyMessage="No habits yet. Click the + button to create one!" />

      {/* Mobile FAB */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => openModal()}
        className="md:hidden fixed bottom-20 right-6 w-14 h-14 bg-accent-primary rounded-full shadow-lg shadow-accent-primary/30 flex items-center justify-center text-white z-40"
      >
        <Plus size={24} />
      </motion.button>
    </motion.div>
  );
}
