import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { fadeInUp } from '../animations/variants';
import { generateHeatmapData } from '../constants/mockData';
import { cn } from '../utils/helpers';

const intensityColors = [
  'bg-bg-tertiary',
  'bg-primary/20',
  'bg-primary/40',
  'bg-primary/60',
  'bg-primary/90',
];

const dayLabels = ['', 'Mon', '', 'Wed', '', 'Fri', ''];

export default function ContributionHeatmap() {
  const data = useMemo(() => generateHeatmapData(), []);

  // Group data into weeks
  const weeks = useMemo(() => {
    const result = [];
    let currentWeek = [];
    data.forEach((day) => {
      if (day.dayOfWeek === 0 && currentWeek.length > 0) {
        result.push(currentWeek);
        currentWeek = [];
      }
      currentWeek.push(day);
    });
    if (currentWeek.length > 0) result.push(currentWeek);
    return result;
  }, [data]);

  const totalContributions = data.reduce((sum, d) => sum + d.count, 0);

  return (
    <motion.div
      className="glass rounded-xl p-6"
      variants={fadeInUp}
      initial="initial"
      animate="animate"
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-text-primary mb-1">Contribution Activity</h3>
          <p className="text-xs text-text-muted">{totalContributions} contributions in the last year</p>
        </div>
      </div>
      <div className="flex gap-[3px] overflow-x-auto pb-2">
        {/* Day labels */}
        <div className="flex flex-col gap-[3px] mr-1 pt-0">
          {dayLabels.map((label, i) => (
            <div key={i} className="h-[13px] flex items-center">
              <span className="text-[10px] text-text-muted w-6">{label}</span>
            </div>
          ))}
        </div>
        {/* Weeks */}
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-[3px]">
            {week.map((day, di) => (
              <motion.div
                key={day.date}
                className={cn(
                  'w-[13px] h-[13px] rounded-[2px] transition-colors duration-200',
                  intensityColors[day.count]
                )}
                whileHover={{ scale: 1.8, zIndex: 10 }}
                title={`${day.date}: ${day.count} contributions`}
              />
            ))}
          </div>
        ))}
      </div>
      {/* Legend */}
      <div className="flex items-center gap-1 mt-3 justify-end">
        <span className="text-[10px] text-text-muted mr-1">Less</span>
        {intensityColors.map((color, i) => (
          <div key={i} className={cn('w-[13px] h-[13px] rounded-[2px]', color)} />
        ))}
        <span className="text-[10px] text-text-muted ml-1">More</span>
      </div>
    </motion.div>
  );
}
