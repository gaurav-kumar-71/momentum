import useStore from '../store/useStore';
import { getPastDays } from '../utils/dateUtils';
import { calculateCompletionRate, calculateStreak } from '../utils/habitUtils';

export const useAnalytics = (days = 30) => {
  const { habits, completions } = useStore();
  const pastDays = getPastDays(days);

  // Trend Data
  const trendData = pastDays.map((date, index) => {
    const activeHabitsForDay = habits.filter(h => {
      // Basic approximation: assuming all habits active on all days for simplicity in trend
      // A robust implementation would check frequency against dayOfWeek
      return true; 
    });
    
    const completedCount = activeHabitsForDay.filter(h => completions[date]?.[h.id]).length;
    const rate = activeHabitsForDay.length > 0 ? (completedCount / activeHabitsForDay.length) * 100 : 0;
    
    return {
      date,
      displayDate: date.substring(5), // MM-DD
      completion: rate,
      // Simple Moving average approximation for visual
      movingAvg: rate * 0.9 + (Math.random() * 10 - 5) 
    };
  });

  // Smooth moving average
  let sum = 0;
  for (let i=0; i<trendData.length; i++) {
    sum += trendData[i].completion;
    trendData[i].movingAvg = i >= 3 ? (sum / (i+1)) : trendData[i].completion;
  }

  // Distribution
  let completedTasks = 0;
  let missedTasks = 0;
  
  pastDays.forEach(date => {
    habits.forEach(h => {
      if (completions[date]?.[h.id]) completedTasks++;
      else missedTasks++; // Simplified
    });
  });

  // Leaderboard
  const leaderboard = habits.map(h => ({
    id: h.id,
    name: h.name,
    color: h.color,
    streak: calculateStreak(h.id, completions),
    rate: calculateCompletionRate(h.id, completions, days)
  })).sort((a, b) => b.rate - a.rate);

  return { trendData, completedTasks, missedTasks, leaderboard };
};
