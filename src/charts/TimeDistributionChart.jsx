import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { fadeInUp } from '../animations/variants';
import { timeDistribution } from '../constants/mockData';

function CustomTooltip({ active, payload }) {
  if (!active || !payload || !payload.length) return null;
  const data = payload[0];
  return (
    <div className="glass rounded-lg px-4 py-3 shadow-xl border border-border">
      <p className="text-sm font-medium text-text-primary">
        <span className="inline-block w-2 h-2 rounded-full mr-2" style={{ backgroundColor: data.payload.color }} />
        {data.name}
      </p>
      <p className="text-xs text-text-secondary mt-1">{data.value}% of total time</p>
    </div>
  );
}

export default function TimeDistributionChart() {
  return (
    <motion.div
      className="glass rounded-xl p-6"
      variants={fadeInUp}
      initial="initial"
      animate="animate"
    >
      <h3 className="text-sm font-semibold text-text-primary mb-1">Time Distribution</h3>
      <p className="text-xs text-text-muted mb-4">How you spend your time</p>
      <div className="flex items-center gap-6">
        <ResponsiveContainer width="50%" height={200}>
          <PieChart>
            <Pie
              data={timeDistribution}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={80}
              paddingAngle={3}
              dataKey="value"
              stroke="none"
            >
              {timeDistribution.map((entry, index) => (
                <Cell key={index} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="flex-1 space-y-2">
          {timeDistribution.map((item) => (
            <div key={item.name} className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
              <span className="text-xs text-text-secondary flex-1">{item.name}</span>
              <span className="text-xs font-medium text-text-primary">{item.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
