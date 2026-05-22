import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { useThemeStore } from '../../store/themeStore';

export default function HoverGlowBorder({ children, className = '' }) {
  const { accentColor } = useThemeStore();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <div
      className={`relative group rounded-xl ${className}`}
      onMouseMove={handleMouseMove}
    >
      {/* Glow Border Effect */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              300px circle at ${mouseX}px ${mouseY}px,
              ${accentColor}40,
              transparent 80%
            )
          `,
        }}
      />
      {/* Content wrapper with actual background */}
      <div className="relative h-full w-full rounded-xl bg-bg-secondary/80 backdrop-blur-xl border border-border">
        {children}
      </div>
    </div>
  );
}
