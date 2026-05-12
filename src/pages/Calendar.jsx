import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, addMonths, subMonths, isSameMonth, isToday, parseISO } from 'date-fns';
import useStore from '../store/useStore';
import Card from '../components/ui/Card';

export default function Calendar() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [direction, setDirection] = useState(0);
  const { completions, habits } = useStore();
  const [selectedDate, setSelectedDate] = useState(null);

  const daysInMonth = useMemo(() => {
    const start = startOfMonth(currentMonth);
    const end = endOfMonth(currentMonth);
    return eachDayOfInterval({ start, end });
  }, [currentMonth]);

  const handlePrev = () => {
    setDirection(-1);
    setCurrentMonth(subMonths(currentMonth, 1));
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentMonth(addMonths(currentMonth, 1));
  };

  const activeHabitsCount = habits.length;

  const monthStats = useMemo(() => {
    let perfectDays = 0;
    let totalCompletions = 0;
    let bestDayCount = 0;

    daysInMonth.forEach(d => {
      const dateStr = format(d, 'yyyy-MM-dd');
      const comps = completions[dateStr] ? Object.keys(completions[dateStr]).length : 0;
      
      totalCompletions += comps;
      if (comps > bestDayCount) bestDayCount = comps;
      if (activeHabitsCount > 0 && comps >= activeHabitsCount) perfectDays++;
    });

    return { perfectDays, totalCompletions, bestDayCount };
  }, [daysInMonth, completions, activeHabitsCount]);

  const slideVariants = {
    enter: (dir) => ({ x: dir > 0 ? 50 : -50, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir < 0 ? 50 : -50, opacity: 0 })
  };

  const getDayData = (dateStr) => {
    const dayComps = completions[dateStr] || {};
    const compCount = Object.keys(dayComps).length;
    const isPerfect = activeHabitsCount > 0 && compCount >= activeHabitsCount;
    const rate = activeHabitsCount > 0 ? compCount / activeHabitsCount : 0;
    
    // Get colors of completed habits (max 3 for dots)
    const dotColors = [];
    Object.keys(dayComps).forEach(hId => {
      if (dotColors.length < 3) {
        const habit = habits.find(h => h.id === hId);
        if (habit) dotColors.push(habit.color);
      }
    });

    return { compCount, isPerfect, rate, dotColors };
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-heading font-bold text-white mb-1">Calendar</h1>
        
        <div className="flex items-center gap-4 bg-bg-secondary p-2 rounded-xl border border-white/5">
          <button onClick={handlePrev} className="p-1 hover:bg-white/10 rounded-md transition-colors"><ChevronLeft size={20} /></button>
          <span className="font-heading font-bold min-w-[120px] text-center">{format(currentMonth, 'MMMM yyyy')}</span>
          <button onClick={handleNext} className="p-1 hover:bg-white/10 rounded-md transition-colors"><ChevronRight size={20} /></button>
        </div>
      </div>

      <Card className="overflow-hidden">
        <div className="grid grid-cols-7 gap-1 mb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
            <div key={d} className="text-center text-xs font-medium text-warm-300 py-2">{d}</div>
          ))}
        </div>

        <div className="relative min-h-[300px]">
          <AnimatePresence custom={direction} mode="wait">
            <motion.div
              key={currentMonth.toISOString()}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: 'tween', duration: 0.3 }}
              className="grid grid-cols-7 gap-1"
            >
              {/* Padding days */}
              {Array.from({ length: startOfMonth(currentMonth).getDay() }).map((_, i) => (
                <div key={`pad-${i}`} className="aspect-square rounded-xl bg-white/[0.02]" />
              ))}

              {daysInMonth.map(date => {
                const dateStr = format(date, 'yyyy-MM-dd');
                const data = getDayData(dateStr);
                const isCurrentToday = isToday(date);
                
                let bgOpacity = data.rate * 0.4; // max 0.4 opacity of orange
                
                return (
                  <motion.button
                    key={dateStr}
                    whileHover={{ scale: 1.05, zIndex: 10 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedDate(dateStr)}
                    className={`aspect-square rounded-xl relative flex flex-col items-center justify-center border transition-colors ${
                      isCurrentToday ? 'border-accent-primary ring-1 ring-accent-primary' : 'border-white/5 hover:border-white/20'
                    }`}
                    style={{ 
                      backgroundColor: data.compCount > 0 ? `rgba(255, 107, 53, ${bgOpacity})` : 'rgba(255,255,255,0.02)'
                    }}
                  >
                    <span className={`text-sm font-medium z-10 ${data.compCount > 0 ? 'text-white' : 'text-warm-200'}`}>
                      {format(date, 'd')}
                    </span>
                    
                    {data.isPerfect && (
                      <Star size={10} className="text-accent-gold absolute top-1 right-1" fill="currentColor" />
                    )}
                    
                    <div className="absolute bottom-1.5 flex gap-0.5">
                      {data.dotColors.map((c, i) => (
                        <div key={i} className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: c }} />
                      ))}
                      {data.compCount > 3 && <div className="w-1 h-1 rounded-full bg-white/50" />}
                    </div>
                  </motion.button>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="flex items-center justify-between p-4">
          <span className="text-warm-200">Perfect Days</span>
          <span className="text-2xl font-heading font-bold text-accent-gold">{monthStats.perfectDays}</span>
        </Card>
        <Card className="flex items-center justify-between p-4">
          <span className="text-warm-200">Total Completions</span>
          <span className="text-2xl font-heading font-bold text-accent-primary">{monthStats.totalCompletions}</span>
        </Card>
        <Card className="flex items-center justify-between p-4">
          <span className="text-warm-200">Best Day</span>
          <span className="text-2xl font-heading font-bold text-accent-green">{monthStats.bestDayCount} tasks</span>
        </Card>
      </div>
    </motion.div>
  );
}
