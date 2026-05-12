import { motion } from 'framer-motion';

export default function Card({ children, glow = false, className = '', ...props }) {
  const cardClass = glow ? 'glow-card' : 'glass-card';
  
  return (
    <motion.div
      whileHover={{ scale: 1.01, y: -1 }}
      className={`${cardClass} p-5 ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
