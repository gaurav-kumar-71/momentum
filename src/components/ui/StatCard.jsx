import Card from './Card';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function StatCard({ label, value, subtext, color, icon: Icon }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    // Simple count up animation if value is a number
    if (typeof value === 'number') {
      let start = 0;
      const duration = 1000;
      const stepTime = 20;
      const steps = duration / stepTime;
      const inc = value / steps;
      
      const timer = setInterval(() => {
        start += inc;
        if (start >= value) {
          setDisplayValue(value);
          clearInterval(timer);
        } else {
          setDisplayValue(Math.floor(start));
        }
      }, stepTime);
      return () => clearInterval(timer);
    } else {
      setDisplayValue(value);
    }
  }, [value]);

  return (
    <Card className="relative overflow-hidden group">
      <div 
        className="absolute top-0 left-0 w-full h-1 opacity-80 group-hover:opacity-100 transition-opacity" 
        style={{ backgroundColor: color }}
      />
      <div className="flex justify-between items-start mb-2">
        <span className="text-sm font-medium text-warm-200">{label}</span>
        {Icon && <Icon size={18} style={{ color }} className="opacity-80" />}
      </div>
      <div className="text-3xl font-heading font-bold text-white mb-1">
        {displayValue}{typeof value === 'number' && label.includes('%') ? '%' : ''}
      </div>
      {subtext && <div className="text-xs text-warm-300">{subtext}</div>}
    </Card>
  );
}
