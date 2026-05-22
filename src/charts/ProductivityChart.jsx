import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { fadeInUp } from '../animations/variants';
import { monthlyProductivity } from '../constants/mockData';

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload) return null;
  return (
    <div className="glass rounded-lg px-4 py-3 shadow-xl border border-border">
      <p className="text-sm font-medium text-text-primary mb-1">{label}</p>
      {payload.map((item, i) => (
        <p key={i} className="text-xs text-text-secondary">
          <span className="inline-block w-2 h-2 rounded-full mr-2" style={{ backgroundColor: item.color }} />
          {item.name}: {item.value}%
        </p>
      ))}
    </div>
  );
}

export default function ProductivityChart() {
  return (
    <motion.div
      className="glass rounded-xl p-6"
      variants={fadeInUp}
      initial="initial"
      animate="animate"
    >
      <h3 className="text-sm font-semibold text-text-primary mb-1">Productivity Trend</h3>
      <p className="text-xs text-text-muted mb-6">Score vs target over 8 weeks</p>
      <ResponsiveContainer width="100%" height={240}>
        <LineChart data={monthlyProductivity}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis dataKey="week" tick={{ fill: '#52525b', fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis domain={[60, 100]} tick={{ fill: '#52525b', fontSize: 12 }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} />
          <Line type="monotone" dataKey="score" name="Score" stroke="#22c55e" strokeWidth={2.5} dot={{ fill: '#22c55e', r: 4 }} activeDot={{ r: 6, fill: '#22c55e', stroke: '#0a0a0a', strokeWidth: 2 }} />
          <Line type="monotone" dataKey="target" name="Target" stroke="#52525b" strokeWidth={1.5} strokeDasharray="5 5" dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
