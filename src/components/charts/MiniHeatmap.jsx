import { useMemo } from 'react';
import { getPastDays } from '../../utils/dateUtils';
import useStore from '../../store/useStore';

export default function MiniHeatmap() {
  const { completions, habits } = useStore();
  
  const days = useMemo(() => {
    const past30 = getPastDays(30);
    const maxPossible = habits.length > 0 ? habits.length : 1;
    
    return past30.map(dateStr => {
      let completedCount = 0;
      if (completions[dateStr]) {
        completedCount = Object.keys(completions[dateStr]).length;
      }
      const intensity = completedCount === 0 ? 0 : Math.ceil((completedCount / maxPossible) * 4);
      return { date: dateStr, intensity, count: completedCount };
    }).reverse(); // Left to right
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

  return (
    <div className="flex flex-wrap gap-1 md:gap-1.5 mt-2">
      {days.map((day, i) => (
        <div
          key={i}
          className="w-4 h-4 md:w-5 md:h-5 rounded-sm flex-shrink-0"
          style={{ backgroundColor: getColor(day.intensity) }}
          title={`${day.date}: ${day.count} completed`}
        />
      ))}
    </div>
  );
}
