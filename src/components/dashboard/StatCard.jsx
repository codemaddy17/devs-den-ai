import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import * as Icons from 'lucide-react';
import { useAnimatedCounter } from '../../hooks';
import { cn } from '../../utils/helpers';
import SpotlightCard from '../animations/SpotlightCard';
import { springs } from '../../animations/variants';

export default function StatCard({ stat, index }) {
  const Icon = Icons[stat.icon] || Icons.Activity;
  const animatedValue = useAnimatedCounter(stat.value, 1500 + index * 200);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, springs.fluid);
  const mouseYSpring = useSpring(y, springs.fluid);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['7deg', '-7deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-7deg', '7deg']);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: index * 0.1, ...springs.fluid }}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="cursor-pointer relative z-10 perspective-1000"
    >
      <SpotlightCard className="p-5 h-full w-full">
        <motion.div 
          style={{ transform: 'translateZ(20px)' }}
          className="flex items-start justify-between mb-4"
        >
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
            <Icon size={20} className="text-primary" />
          </div>
          <div className={cn(
            'flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full',
            stat.trendUp ? 'text-primary bg-primary/10' : 'text-danger bg-danger/10'
          )}>
            {stat.trendUp ? (
              <Icons.TrendingUp size={12} />
            ) : (
              <Icons.TrendingDown size={12} />
            )}
            {stat.trend}
          </div>
        </motion.div>
        <motion.div style={{ transform: 'translateZ(30px)' }} className="space-y-1">
          <p className="text-2xl font-bold text-text-primary">
            {animatedValue}{stat.suffix}
          </p>
          <p className="text-xs text-text-secondary">{stat.label}</p>
        </motion.div>
      </SpotlightCard>
    </motion.div>
  );
}
