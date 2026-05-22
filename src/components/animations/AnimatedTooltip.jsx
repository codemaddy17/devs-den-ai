import { useState } from 'react';
import { motion, AnimatePresence, useTransform, useMotionValue, useSpring } from 'framer-motion';

export default function AnimatedTooltip({ item, children }) {
  const [isHovered, setIsHovered] = useState(false);
  const x = useMotionValue(0); // goes from -100 to 100

  // Spring physics for smooth movement
  const springConfig = { stiffness: 100, damping: 5 };
  const smoothX = useSpring(x, springConfig);

  // Rotate based on x movement
  const rotate = useTransform(smoothX, [-100, 100], [-15, 15]);
  // Slight translation based on x movement
  const translateX = useTransform(smoothX, [-100, 100], [-30, 30]);

  const handleMouseMove = (e) => {
    const halfWidth = e.currentTarget.offsetWidth / 2;
    // Calculate mouse position relative to center of element (-halfWidth to halfWidth)
    const offsetX = e.nativeEvent.offsetX - halfWidth;
    x.set(offsetX);
  };

  return (
    <div
      className="relative group inline-block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        x.set(0);
      }}
      onMouseMove={handleMouseMove}
    >
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.6 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              transition: { type: 'spring', stiffness: 260, damping: 20 },
            }}
            exit={{ opacity: 0, y: 10, scale: 0.6 }}
            style={{
              x: translateX,
              rotate,
            }}
            className="absolute -top-12 -left-1/2 translate-x-1/2 flex flex-col items-center justify-center rounded-md bg-bg-elevated z-50 shadow-xl px-4 py-2"
          >
            <div className="font-bold text-text-primary text-xs whitespace-nowrap">
              {item.name}
            </div>
            {item.description && (
              <div className="text-text-muted text-[10px] whitespace-nowrap mt-0.5">
                {item.description}
              </div>
            )}
            
            {/* Tooltip pointer */}
            <div className="absolute inset-x-0 w-full -bottom-[5px] flex justify-center">
              <div className="w-3 h-3 bg-bg-elevated rotate-45 rounded-sm" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {children}
    </div>
  );
}
