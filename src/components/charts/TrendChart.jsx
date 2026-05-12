import { ResponsiveContainer, ComposedChart, Area, Line, XAxis, YAxis, Tooltip } from 'recharts';

export default function TrendChart({ data }) {
  if (!data || data.length === 0) return null;

  return (
    <div className="h-[250px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="trendGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ff6b35" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#ff6b35" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <XAxis 
            dataKey="displayDate" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#a89a8e', fontSize: 12 }} 
            minTickGap={30}
          />
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#a89a8e', fontSize: 12 }}
            domain={[0, 100]}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#1e1916', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
            itemStyle={{ color: '#ff6b35' }}
            labelStyle={{ color: '#f5f0eb' }}
          />
          <Area 
            type="monotone" 
            dataKey="completion" 
            stroke="#ff6b35" 
            fill="url(#trendGrad)" 
            strokeWidth={2} 
            isAnimationActive={true}
          />
          <Line 
            type="monotone" 
            dataKey="movingAvg" 
            stroke="#fbbf24" 
            strokeDasharray="4 4" 
            strokeWidth={1.5} 
            dot={false}
            isAnimationActive={true}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
