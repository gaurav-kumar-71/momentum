import { motion } from 'framer-motion';

export default function MiniBarChart({ data = [], color = '#ff6b35' }) {
  // data is array of 1s and 0s
  return (
    <div className="flex items-end gap-1 h-8 w-24">
      {data.map((val, i) => (
        <motion.div
          key={i}
          initial={{ height: '20%' }}
          animate={{ height: val ? '100%' : '20%' }}
          transition={{ duration: 0.5, delay: i * 0.05 }}
          className="w-full rounded-sm opacity-80"
          style={{ backgroundColor: val ? color : '#3d3028' }}
        />
      ))}
    </div>
  );
}
