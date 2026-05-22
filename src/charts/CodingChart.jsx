import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { fadeInUp } from '../animations/variants';
import { weeklyAnalytics } from '../constants/mockData';

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload) return null;
  return (
    <div className="glass rounded-lg px-4 py-3 shadow-xl border border-border">
      <p className="text-sm font-medium text-text-primary mb-1">{label}</p>
      {payload.map((item, i) => (
        <p key={i} className="text-xs text-text-secondary">
          <span className="inline-block w-2 h-2 rounded-full mr-2" style={{ backgroundColor: item.color }} />
          {item.name}: {item.value}{item.name === 'Hours' ? 'h' : ''}
        </p>
      ))}
    </div>
  );
}

export default function CodingChart() {
  return (
    <motion.div
      className="glass rounded-xl p-6"
      variants={fadeInUp}
      initial="initial"
      animate="animate"
    >
      <h3 className="text-sm font-semibold text-text-primary mb-1">Weekly Coding Analytics</h3>
      <p className="text-xs text-text-muted mb-6">Hours and commits this week</p>
      <ResponsiveContainer width="100%" height={240}>
        <AreaChart data={weeklyAnalytics}>
          <defs>
            <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorCommits" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis dataKey="day" tick={{ fill: '#52525b', fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#52525b', fontSize: 12 }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} />
          <Area type="monotone" dataKey="hours" name="Hours" stroke="#22c55e" fill="url(#colorHours)" strokeWidth={2} />
          <Area type="monotone" dataKey="commits" name="Commits" stroke="#3b82f6" fill="url(#colorCommits)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
