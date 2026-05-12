import useStore from '../store/useStore';
import { getTodayStr } from '../utils/dateUtils';
import { calculateStreak, calculateCompletionRate } from '../utils/habitUtils';

export const useHabits = () => {
  const { habits, completions } = useStore();
  
  const getTodayHabits = () => {
    const today = new Date();
    const dayOfWeek = today.getDay();
    
    return habits.filter(h => {
      if (h.frequency === 'Daily') return true;
      if (h.frequency === 'Weekdays' && dayOfWeek !== 0 && dayOfWeek !== 6) return true;
      if (h.frequency === 'Custom' && h.customDays?.includes(dayOfWeek)) return true;
      return false;
    });
  };

  const todayHabits = getTodayHabits();
  const todayStr = getTodayStr();
  
  const todayCompletedCount = todayHabits.filter(h => completions[todayStr]?.[h.id]).length;
  const todayProgress = todayHabits.length > 0 ? Math.round((todayCompletedCount / todayHabits.length) * 100) : 0;

  const habitsWithStats = habits.map(h => ({
    ...h,
    streak: calculateStreak(h.id, completions),
    completionRate: calculateCompletionRate(h.id, completions)
  }));

  return {
    habits: habitsWithStats,
    todayHabits,
    todayProgress,
    todayCompletedCount,
    totalHabits: habits.length
  };
};
