import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell
} from 'recharts';
import { Flame, Target, Clock, Code, TrendingUp, Calendar } from 'lucide-react';
import { staggerContainer, staggerItem } from '../animations/variants';
import { useAnimatedCounter } from '../hooks';
import { languageUsage, dailyProductivity, weeklyConsistency } from '../constants/mockData';
import ContributionHeatmap from '../charts/ContributionHeatmap';
import { cn } from '../utils/helpers';

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload) return null;
  return (
    <div className="glass rounded-lg px-4 py-3 shadow-xl border border-border">
      <p className="text-sm font-medium text-text-primary mb-1">{label}</p>
      {payload.map((item, i) => (
        <p key={i} className="text-xs text-text-secondary">
          <span className="inline-block w-2 h-2 rounded-full mr-2" style={{ backgroundColor: item.color }} />
          {item.name}: {item.value}{item.name === 'Hours' ? 'h' : item.name === 'Score' ? '%' : ''}
        </p>
      ))}
    </div>
  );
}

function CircularProgress({ value, max, size = 100, strokeWidth = 8, color = '#22c55e' }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const percentage = (value / max) * 100;
  const offset = circumference - (percentage / 100) * circumference;
  const animatedValue = useAnimatedCounter(value, 1200);

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke={color} strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        />
      </svg>
      <div className="absolute text-center">
        <span className="text-lg font-bold text-text-primary">{animatedValue}</span>
        <span className="text-xs text-text-muted">/{max}</span>
      </div>
    </div>
  );
}

function AnalyticsStat({ icon: Icon, label, value, suffix, color, index }) {
  const animatedValue = useAnimatedCounter(value, 1200 + index * 150);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="glass rounded-xl p-5"
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${color}15` }}>
          <Icon size={18} style={{ color }} />
        </div>
        <span className="text-xs text-text-secondary">{label}</span>
      </div>
      <p className="text-2xl font-bold text-text-primary">{animatedValue}{suffix}</p>
    </motion.div>
  );
}

export default function Analytics() {
  const [timeRange, setTimeRange] = useState('week');

  const stats = [
    { icon: Flame, label: 'Current Streak', value: 23, suffix: ' days', color: '#f59e0b' },
    { icon: Target, label: 'Weekly Score', value: 87, suffix: '%', color: '#22c55e' },
    { icon: Clock, label: 'Avg Focus/Day', value: 6.8, suffix: 'h', color: '#3b82f6' },
    { icon: Code, label: 'Lines Written', value: 4250, suffix: '', color: '#a855f7' },
  ];

  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={staggerItem} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Analytics</h1>
          <p className="text-sm text-text-secondary mt-1">Deep insights into your development habits</p>
        </div>
        <div className="flex items-center gap-2">
          {['week', 'month', 'year'].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={cn(
                'text-xs px-3 py-1.5 rounded-lg capitalize transition-all cursor-pointer',
                timeRange === range
                  ? 'bg-primary/10 text-primary border border-primary/30'
                  : 'glass text-text-secondary hover:text-text-primary'
              )}
            >
              {range}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <AnalyticsStat key={stat.label} {...stat} index={i} />
        ))}
      </div>

      {/* Daily Productivity Chart */}
      <motion.div variants={staggerItem} className="glass rounded-xl p-6">
        <h3 className="text-sm font-semibold text-text-primary mb-1">Daily Productivity</h3>
        <p className="text-xs text-text-muted mb-6">Score and hours over the past week</p>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={dailyProductivity}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="date" tick={{ fill: '#52525b', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#52525b', fontSize: 12 }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="score" name="Score" radius={[6, 6, 0, 0]} maxBarSize={40}>
              {dailyProductivity.map((entry, index) => (
                <Cell key={index} fill={entry.score >= 85 ? '#22c55e' : entry.score >= 70 ? '#f59e0b' : '#ef4444'} fillOpacity={0.8} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Contribution Heatmap */}
      <ContributionHeatmap />

      {/* Language Usage + Weekly Consistency */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Language Usage */}
        <motion.div variants={staggerItem} className="glass rounded-xl p-6">
          <h3 className="text-sm font-semibold text-text-primary mb-1">Language Usage</h3>
          <p className="text-xs text-text-muted mb-6">Hours spent by language</p>
          <div className="space-y-4">
            {languageUsage.map((lang, i) => (
              <motion.div
                key={lang.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm text-text-primary">{lang.name}</span>
                  <span className="text-xs text-text-secondary">{lang.hours}h ({lang.percentage}%)</span>
                </div>
                <div className="h-2 rounded-full bg-bg-tertiary overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${lang.percentage}%` }}
                    transition={{ duration: 1, delay: 0.5 + i * 0.1, ease: 'easeOut' }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: lang.color }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Weekly Consistency */}
        <motion.div variants={staggerItem} className="glass rounded-xl p-6">
          <h3 className="text-sm font-semibold text-text-primary mb-1">Weekly Consistency</h3>
          <p className="text-xs text-text-muted mb-6">Days active per week</p>
          <div className="flex items-center justify-center gap-8 mb-8">
            {weeklyConsistency.map((week, i) => (
              <div key={week.week} className="text-center">
                <CircularProgress
                  value={week.days}
                  max={7}
                  size={80}
                  strokeWidth={6}
                  color={week.days >= week.target ? '#22c55e' : '#f59e0b'}
                />
                <p className="text-xs text-text-secondary mt-2">{week.week}</p>
              </div>
            ))}
          </div>
          <div className="glass rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp size={16} className="text-primary" />
              <span className="text-sm font-medium text-text-primary">Consistency Score</span>
            </div>
            <p className="text-xs text-text-secondary">
              You've been active <span className="text-primary font-medium">22 out of 28 days</span> this month. 
              That's a <span className="text-primary font-medium">78.5%</span> consistency rate. Keep it up!
            </p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
