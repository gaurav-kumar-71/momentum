export default function Badge({ children, color = '#ff6b35', className = '' }) {
  // Try to use a transparent version of the color for background
  return (
    <span 
      className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold ${className}`}
      style={{ 
        backgroundColor: `${color}20`, // 20 is hex opacity 12%
        color: color 
      }}
    >
      {children}
    </span>
  );
}
