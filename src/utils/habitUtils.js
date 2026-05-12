import { getTodayStr, getPastDays } from './dateUtils';

export const calculateStreak = (habitId, completions) => {
  let streak = 0;
  let currentDate = new Date();
  
  // Check if completed today
  const todayStr = getTodayStr();
  if (completions[todayStr]?.[habitId]) {
    streak++;
    currentDate.setDate(currentDate.getDate() - 1);
  } else {
    // If not completed today, maybe yesterday?
    currentDate.setDate(currentDate.getDate() - 1);
    const yesterdayStr = currentDate.toISOString().split('T')[0];
    if (!completions[yesterdayStr]?.[habitId]) {
      return 0; // Streak broken
    }
  }

  // Count backwards
  while (true) {
    const dateStr = currentDate.toISOString().split('T')[0];
    if (completions[dateStr]?.[habitId]) {
      streak++;
      currentDate.setDate(currentDate.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
};

export const calculateCompletionRate = (habitId, completions, days = 30) => {
  const pastDays = getPastDays(days);
  let doneCount = 0;
  pastDays.forEach(day => {
    if (completions[day]?.[habitId]) doneCount++;
  });
  return Math.round((doneCount / days) * 100);
};
