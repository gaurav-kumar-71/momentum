import { useMemo } from 'react';
import { subDays, format } from 'date-fns';

export default function HeatmapChart({ completions, habits }) {
  const WEEKS = 52;
  const DAYS_IN_WEEK = 7;
  
  const days = useMemo(() => {
    const today = new Date();
    const result = [];
    const totalDays = WEEKS * DAYS_IN_WEEK;
    
    // Calculate total active habits to determine max possible completions per day
    // For simplicity, we just use habits.length
    const maxPossible = habits.length > 0 ? habits.length : 1;

    for (let i = totalDays - 1; i >= 0; i--) {
      const d = subDays(today, i);
      const dateStr = format(d, 'yyyy-MM-dd');
      
      let completedCount = 0;
      if (completions[dateStr]) {
        completedCount = Object.keys(completions[dateStr]).length;
      }
      
      const intensity = completedCount === 0 ? 0 : Math.ceil((completedCount / maxPossible) * 4);
      // intensity is 0 to 4
      
      result.push({
        date: dateStr,
        intensity,
        completedCount
      });
    }
    return result;
  }, [completions, habits]);

  const getColor = (intensity) => {
    switch(intensity) {
      case 4: return '#ff6b35';
      case 3: return 'rgba(255, 107, 53, 0.75)';
      case 2: return 'rgba(255, 107, 53, 0.5)';
      case 1: return 'rgba(255, 107, 53, 0.25)';
      default: return '#1e1916';
    }
  };

  // Group by weeks
  const weeks = [];
  for (let i = 0; i < WEEKS; i++) {
    weeks.push(days.slice(i * DAYS_IN_WEEK, (i + 1) * DAYS_IN_WEEK));
  }

  return (
    <div className="w-full overflow-x-auto custom-scrollbar pb-2">
      <div className="flex gap-1" style={{ minWidth: 'max-content' }}>
        {weeks.map((week, wIdx) => (
          <div key={wIdx} className="flex flex-col gap-1">
            {week.map((day, dIdx) => (
              <div 
                key={day.date}
                className="w-3 h-3 md:w-4 md:h-4 rounded-sm transition-colors hover:ring-1 hover:ring-white/50"
                style={{ backgroundColor: getColor(day.intensity) }}
                title={`${day.date}: ${day.completedCount} habits completed`}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
