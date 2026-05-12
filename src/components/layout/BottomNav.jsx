import { Home, CheckSquare, BarChart3, CalendarDays, Settings } from 'lucide-react';
import useStore from '../../store/useStore';

const NAV_ITEMS = [
  { id: 'dashboard', icon: Home, label: 'Home' },
  { id: 'habits', icon: CheckSquare, label: 'Habits' },
  { id: 'analytics', icon: BarChart3, label: 'Stats' },
  { id: 'calendar', icon: CalendarDays, label: 'Cal' },
  { id: 'settings', icon: Settings, label: 'Set' }
];

export default function BottomNav() {
  const { ui: { activeView }, setActiveView } = useStore();

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-bg-secondary/90 backdrop-blur-xl border-t border-white/10 flex items-center justify-around z-40 pb-safe">
      {NAV_ITEMS.map(({ id, icon: Icon, label }) => {
        const isActive = activeView === id;
        return (
          <button
            key={id}
            onClick={() => setActiveView(id)}
            className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${
              isActive ? 'text-accent-primary' : 'text-warm-200'
            }`}
          >
            <Icon size={22} className={isActive ? 'fill-accent-primary/20' : ''} />
            <span className="text-[10px] font-medium">{label}</span>
          </button>
        );
      })}
    </div>
  );
}
