import { saveHabit, saveCompletion, clearAllData } from '../db/database';
import { getPastDays } from './dateUtils';

const SAMPLE_HABITS = [
  { id: 'h1', name: 'Drink 8 glasses of water', category: 'Health', frequency: 'Daily', timeOfDay: 'Anytime', color: '#4ade80', emoji: '💧', rate: 0.8 },
  { id: 'h2', name: 'Morning run', category: 'Fitness', frequency: 'Daily', timeOfDay: 'Morning', color: '#ff6b35', emoji: '🏃', rate: 0.65 },
  { id: 'h3', name: 'Read 30 minutes', category: 'Mind', frequency: 'Daily', timeOfDay: 'Evening', color: '#c084fc', emoji: '📚', rate: 0.85 },
  { id: 'h4', name: 'Meditate 10 mins', category: 'Mind', frequency: 'Daily', timeOfDay: 'Morning', color: '#22d3ee', emoji: '🧘', rate: 0.7 },
  { id: 'h5', name: 'Review daily goals', category: 'Work', frequency: 'Weekdays', timeOfDay: 'Morning', color: '#fbbf24', emoji: '💼', rate: 0.75 },
  { id: 'h6', name: 'Practice guitar', category: 'Creativity', frequency: 'Custom', customDays: [1, 3, 5], timeOfDay: 'Evening', color: '#e879f9', emoji: '🎸', rate: 0.6 }
];

export async function seedDataIfRequired() {
  if (localStorage.getItem('momentum_seeded')) return;
  
  await clearAllData();
  const past90Days = getPastDays(90);

  for (const template of SAMPLE_HABITS) {
    const { rate, ...habit } = template;
    habit.createdAt = past90Days[0];
    await saveHabit(habit);

    for (const date of past90Days) {
      const dateObj = new Date(date);
      const dayOfWeek = dateObj.getDay();

      let shouldDo = false;
      if (habit.frequency === 'Daily') shouldDo = true;
      if (habit.frequency === 'Weekdays' && dayOfWeek !== 0 && dayOfWeek !== 6) shouldDo = true;
      if (habit.frequency === 'Custom' && habit.customDays.includes(dayOfWeek)) shouldDo = true;

      if (shouldDo && Math.random() < rate) {
        await saveCompletion({ id: `${habit.id}_${date}`, habitId: habit.id, date });
      }
    }
  }

  localStorage.setItem('momentum_seeded', 'true');
}
