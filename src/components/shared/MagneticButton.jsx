import { useRef, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export default function MagneticButton({ children, className = '', strength = 0.5 }) {
  const ref = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  // Use springs for smooth magnetic pull
  const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
  const x = useSpring(0, springConfig);
  const y = useSpring(0, springConfig);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;

    // Calculate distance from center, multiplied by strength
    x.set((clientX - centerX) * strength);
    y.set((clientY - centerY) * strength);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      style={{ x, y }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`magnetic inline-block ${className}`}
    >
      <motion.div
        // Inner content moves slightly more to create parallax effect
        style={{ x: isHovered ? x.get() * 0.2 : 0, y: isHovered ? y.get() * 0.2 : 0 }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
