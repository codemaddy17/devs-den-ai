import { motion } from 'framer-motion';
import { useThemeStore } from '../../store/themeStore';
import { useEffect, useState } from 'react';

export default function AnimatedBackground() {
  const { accentColor } = useThemeStore();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Calculate normalized mouse position (-1 to 1)
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      setMousePosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-[-1]">
      {/* Dynamic ambient glow based on mouse position */}
      <motion.div
        className="absolute w-[80vw] h-[80vh] rounded-full opacity-20 blur-[120px]"
        style={{
          background: `radial-gradient(circle, ${accentColor} 0%, transparent 70%)`,
          left: '50%',
          top: '50%',
        }}
        animate={{
          x: `calc(-50% + ${mousePosition.x * 50}px)`,
          y: `calc(-50% + ${mousePosition.y * 50}px)`,
        }}
        transition={{ type: 'spring', stiffness: 50, damping: 30, mass: 2 }}
      />
      
      {/* Floating Orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10 blur-[100px]"
        style={{ backgroundColor: accentColor }}
        animate={{
          y: [0, -30, 0],
          x: [0, 20, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
      />
      
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-10 blur-[80px]"
        style={{ backgroundColor: accentColor }}
        animate={{
          y: [0, 40, 0],
          x: [0, -30, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />

      {/* Grid overlay for texture */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
    </div>
  );
}
