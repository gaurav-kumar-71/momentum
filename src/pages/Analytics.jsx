import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAnalytics } from '../hooks/useAnalytics';
import Card from '../components/ui/Card';
import TrendChart from '../components/charts/TrendChart';
import DonutChart from '../components/charts/DonutChart';
import BarChart from '../components/charts/BarChart';
import HeatmapChart from '../components/charts/HeatmapChart';
import useStore from '../store/useStore';

export default function Analytics() {
  const [timeframe, setTimeframe] = useState(30);
  const { trendData, completedTasks, missedTasks, leaderboard } = useAnalytics(timeframe);
  const { completions, habits } = useStore();

  const isUp = trendData.length > 1 && trendData[trendData.length - 1].movingAvg > trendData[0].movingAvg;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className="space-y-6"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading font-bold text-white mb-1">Analytics</h1>
          <p className="text-warm-200">Understand your patterns and progress.</p>
        </div>
        
        <div className="flex bg-bg-secondary p-1 rounded-lg border border-white/5 w-fit">
          {[30, 60, 90].map(days => (
            <button
              key={days}
              onClick={() => setTimeframe(days)}
              className={`relative px-4 py-1.5 text-sm font-medium transition-colors ${timeframe === days ? 'text-white' : 'text-warm-200 hover:text-white'}`}
            >
              {timeframe === days && (
                <motion.div layoutId="timeframeTab" className="absolute inset-0 bg-white/10 rounded-md" />
              )}
              <span className="relative z-10">{days}D</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="h-full">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-heading font-bold text-white text-lg">Completion Trend</h3>
              <span className={`text-xs px-2 py-1 rounded-full bg-white/5 font-medium ${isUp ? 'text-accent-green' : 'text-accent-primary'}`}>
                {isUp ? '↗ Trending up' : '↘ Trending down'}
              </span>
            </div>
            <TrendChart data={trendData} />
          </Card>
        </div>

        <div>
          <Card className="h-full">
            <h3 className="font-heading font-bold text-white text-lg mb-6">Task Distribution</h3>
            <DonutChart completed={completedTasks} missed={missedTasks} />
          </Card>
        </div>

        <div className="lg:col-span-3">
          <Card>
            <h3 className="font-heading font-bold text-white text-lg mb-6">52-Week Activity</h3>
            <HeatmapChart completions={completions} habits={habits} />
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card className="h-full">
            <h3 className="font-heading font-bold text-white text-lg mb-6">Habit Leaderboard</h3>
            <div className="h-[250px] overflow-y-auto custom-scrollbar pr-2">
              <BarChart data={leaderboard} />
            </div>
          </Card>
        </div>

        <div>
          <Card className="h-full">
            <h3 className="font-heading font-bold text-white text-lg mb-4">Top Streaks</h3>
            <div className="space-y-4">
              {leaderboard.slice(0, 5).map((habit, idx) => (
                <div key={habit.id} className="flex items-center gap-3">
                  <div className="w-6 text-center font-heading text-warm-300 font-bold">
                    {idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : idx + 1}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm text-white font-medium truncate">{habit.name}</div>
                    <div className="w-full bg-bg-primary h-1.5 rounded-full mt-1 overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min((habit.streak / 30) * 100, 100)}%` }}
                        className="h-full"
                        style={{ backgroundColor: habit.color || '#ff6b35' }}
                      />
                    </div>
                  </div>
                  <div className="text-right text-sm font-mono text-warm-200">
                    {habit.streak}d
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </motion.div>
  );
}
