import { motion } from 'framer-motion';
import { MoreVertical, Edit2, Trash2 } from 'lucide-react';
import HabitCheckbox from './HabitCheckbox';
import Badge from '../ui/Badge';
import MiniBarChart from '../ui/MiniBarChart';
import useStore from '../../store/useStore';
import { getPastDays } from '../../utils/dateUtils';

export default function HabitCard({ habit, dateStr, drag = false }) {
  const { completions, openModal, deleteHabit, toggleCompletion } = useStore();
  
  // Calculate last 7 days chart data
  const past7Days = getPastDays(7).reverse();
  const chartData = past7Days.map(d => completions[d]?.[habit.id] ? 1 : 0);

  const isCompleted = completions[dateStr]?.[habit.id];

  const handleToggle = () => {
    toggleCompletion(habit.id, dateStr);
  };

  return (
    <motion.div
      whileHover={{ scale: 1.01, y: -2 }}
      className="group relative glass-card p-4 flex items-center gap-4 overflow-hidden"
    >
      <div 
        className="absolute left-0 top-0 bottom-0 w-1 opacity-80" 
        style={{ backgroundColor: habit.color }} 
      />
      
      <HabitCheckbox 
        checked={isCompleted} 
        onChange={handleToggle} 
        color={habit.color} 
      />

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xl leading-none">{habit.emoji}</span>
          <h4 className="font-semibold text-white truncate">{habit.name}</h4>
          {habit.streak > 2 && (
            <Badge color="#ff6b35" className="ml-2 whitespace-nowrap">🔥 {habit.streak}</Badge>
          )}
        </div>
        <div className="flex items-center gap-3 text-xs text-warm-200">
          <span>{habit.category}</span>
          <span>•</span>
          <span>{habit.frequency}</span>
          {habit.completionRate > 0 && (
            <>
              <span>•</span>
              <span className="font-mono">{habit.completionRate}% avg</span>
            </>
          )}
        </div>
      </div>

      <div className="hidden sm:block">
        <MiniBarChart data={chartData} color={habit.color} />
      </div>

      <div className="flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
        <button 
          onClick={() => openModal(habit)}
          className="p-2 text-warm-200 hover:text-white transition-colors"
        >
          <Edit2 size={16} />
        </button>
        <button 
          onClick={() => {
            if(confirm('Delete this habit?')) deleteHabit(habit.id);
          }}
          className="p-2 text-warm-200 hover:text-red-500 transition-colors"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </motion.div>
  );
}
