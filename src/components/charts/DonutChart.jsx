import { PieChart as RePieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

export default function DonutChart({ completed, missed }) {
  const data = [
    { name: 'Completed', value: completed },
    { name: 'Missed', value: missed }
  ];
  
  const COLORS = ['#ff6b35', '#3d3028'];

  return (
    <div className="h-[200px] w-full relative flex flex-col items-center">
      <ResponsiveContainer width="100%" height="100%">
        <RePieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
            stroke="none"
            isAnimationActive={true}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{ backgroundColor: '#1e1916', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
            itemStyle={{ color: '#fff' }}
          />
        </RePieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <span className="text-2xl font-heading font-bold text-white">{completed}</span>
        <span className="text-xs text-warm-200">Done</span>
      </div>
      <div className="flex gap-4 mt-2">
        <div className="flex items-center gap-1 text-xs text-warm-200">
          <span className="w-3 h-3 rounded-full bg-accent-primary block"></span> Completed
        </div>
        <div className="flex items-center gap-1 text-xs text-warm-200">
          <span className="w-3 h-3 rounded-full bg-warm-400 block"></span> Missed
        </div>
      </div>
    </div>
  );
}
