import { Zap } from 'lucide-react';

export default function TopBar() {
  return (
    <div className="md:hidden sticky top-0 z-30 bg-bg-primary/80 backdrop-blur-xl border-b border-white/5 p-4 flex items-center justify-center">
      <div className="flex items-center gap-2 text-white font-heading font-bold tracking-tight">
        <Zap size={18} className="text-accent-primary" fill="currentColor" />
        MOMENTUM
      </div>
    </div>
  );
}
