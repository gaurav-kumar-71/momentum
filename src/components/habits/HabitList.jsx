import { motion, AnimatePresence } from 'framer-motion';
import HabitCard from './HabitCard';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
};

export default function HabitList({ habits, dateStr, emptyMessage = "No habits found." }) {
  if (!habits || habits.length === 0) {
    return (
      <div className="text-center py-12 text-warm-300 glass-card">
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-3"
    >
      <AnimatePresence mode="popLayout">
        {habits.map((habit) => (
          <motion.div key={habit.id} variants={itemVariants} layout>
            <HabitCard habit={habit} dateStr={dateStr} />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}
