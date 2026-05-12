import { motion } from 'framer-motion';
import { Home, CheckSquare, BarChart3, CalendarDays, Settings, Zap } from 'lucide-react';
import useStore from '../../store/useStore';

const NAV_ITEMS = [
  { id: 'dashboard', icon: Home, label: 'Dashboard' },
  { id: 'habits', icon: CheckSquare, label: 'Habits' },
  { id: 'analytics', icon: BarChart3, label: 'Analytics' },
  { id: 'calendar', icon: CalendarDays, label: 'Calendar' },
  { id: 'settings', icon: Settings, label: 'Settings' }
];

export default function Sidebar() {
  const { ui: { activeView }, setActiveView } = useStore();

  return (
    <aside className="hidden md:flex flex-col w-64 h-screen bg-bg-secondary border-r border-white/5 p-6">
      <div className="flex items-center gap-3 mb-10 text-white font-heading font-bold text-2xl tracking-tight">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-primary to-accent-peach flex items-center justify-center text-white">
          <Zap size={18} fill="currentColor" />
        </div>
        MOMENTUM
      </div>

      <nav className="flex-1 space-y-2">
        {NAV_ITEMS.map(({ id, icon: Icon, label }) => {
          const isActive = activeView === id;
          return (
            <button
              key={id}
              onClick={() => setActiveView(id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                isActive 
                  ? 'bg-accent-primary/10 text-accent-primary font-medium' 
                  : 'text-warm-200 hover:text-white hover:bg-white/5'
              }`}
            >
              {isActive && (
                <motion.div 
                  layoutId="activeNavIndicator"
                  className="absolute left-0 w-1 h-8 bg-accent-primary rounded-r-full"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <Icon size={20} className={isActive ? 'text-accent-primary' : 'group-hover:scale-110 transition-transform'} />
              {label}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto pt-6 border-t border-white/5 text-xs text-warm-300 text-center">
        v2.0.0 • Warm Obsidian
      </div>
    </aside>
  );
}
