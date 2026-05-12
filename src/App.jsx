import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import useStore from './store/useStore';
import { seedDataIfRequired } from './utils/seedData';
import { useNotifications } from './hooks/useNotifications';

import Sidebar from './components/layout/Sidebar';
import BottomNav from './components/layout/BottomNav';
import TopBar from './components/layout/TopBar';
import HabitForm from './components/habits/HabitForm';
import ToastContainer from './components/ui/Toast';
import Confetti from './components/ui/Confetti';
import { getTodayStr } from './utils/dateUtils';

import Dashboard from './pages/Dashboard';
import Habits from './pages/Habits';
import Analytics from './pages/Analytics';
import Calendar from './pages/Calendar';
import Settings from './pages/Settings';

export default function App() {
  const { initData, ui: { activeView }, completions, habits } = useStore();
  const [loading, setLoading] = useState(true);
  const [showConfetti, setShowConfetti] = useState(false);

  // Check if all today's habits are done to trigger confetti
  useEffect(() => {
    if (loading || habits.length === 0) return;
    
    const todayStr = getTodayStr();
    const dayOfWeek = new Date().getDay();
    
    const todayHabits = habits.filter(h => {
      if (h.frequency === 'Daily') return true;
      if (h.frequency === 'Weekdays' && dayOfWeek !== 0 && dayOfWeek !== 6) return true;
      if (h.frequency === 'Custom' && h.customDays?.includes(dayOfWeek)) return true;
      return false;
    });

    if (todayHabits.length > 0) {
      const allDone = todayHabits.every(h => completions[todayStr]?.[h.id]);
      if (allDone) {
        // Prevent showing confetti on every re-render, only once per day ideally.
        // For simplicity, just show it if we just completed the last one
        // A robust way is storing "lastConfettiDate" in localStorage
        const last = localStorage.getItem('last_confetti_date');
        if (last !== todayStr) {
          setShowConfetti(true);
          localStorage.setItem('last_confetti_date', todayStr);
          setTimeout(() => setShowConfetti(false), 3000);
        }
      }
    }
  }, [completions, habits, loading]);

  useEffect(() => {
    const init = async () => {
      await seedDataIfRequired();
      await initData();
      setLoading(false);
    };
    init();
  }, [initData]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg-primary">
        <div className="w-12 h-12 border-4 border-white/10 border-t-accent-primary rounded-full animate-spin" />
      </div>
    );
  }

  const renderView = () => {
    switch (activeView) {
      case 'dashboard': return <Dashboard />;
      case 'habits': return <Habits />;
      case 'analytics': return <Analytics />;
      case 'calendar': return <Calendar />;
      case 'settings': return <Settings />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen w-full bg-bg-primary overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col relative h-full">
        <TopBar />
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-4 md:p-8 custom-scrollbar">
          <div className="max-w-6xl mx-auto h-full">
            <AnimatePresence mode="wait">
              <div key={activeView} className="h-full">
                {renderView()}
              </div>
            </AnimatePresence>
          </div>
        </main>
        <BottomNav />
      </div>

      <HabitForm />
      <ToastContainer />
      <Confetti trigger={showConfetti} />
    </div>
  );
}
