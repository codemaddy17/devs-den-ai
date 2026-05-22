import { motion } from 'framer-motion';
import { useThemeStore } from '../../store/themeStore';

export default function AuroraBackground({ className = '', children }) {
  const { accentColor } = useThemeStore();

  return (
    <div className={`relative w-full h-full overflow-hidden bg-bg-primary ${className}`}>
      {/* SVG Noise Overlay (Fuzzy effect) */}
      <div 
        className="absolute inset-0 z-10 pointer-events-none opacity-[0.03] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
      
      {/* Aurora Mesh Gradients */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none blur-[100px] opacity-40 mix-blend-screen">
        <motion.div
          className="absolute top-[-50%] left-[-10%] w-[80vw] h-[80vh] rounded-[100%]"
          style={{ background: `radial-gradient(ellipse at center, ${accentColor} 0%, transparent 60%)` }}
          animate={{
            rotate: [0, 90, 180, 270, 360],
            scale: [1, 1.2, 0.8, 1.1, 1],
            x: ['-10%', '20%', '-20%', '10%', '-10%'],
            y: ['0%', '10%', '-10%', '20%', '0%'],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute bottom-[-50%] right-[-10%] w-[90vw] h-[70vh] rounded-[100%]"
          style={{ background: `radial-gradient(ellipse at center, #3b82f6 0%, transparent 60%)` }}
          animate={{
            rotate: [360, 270, 180, 90, 0],
            scale: [1, 0.9, 1.2, 0.8, 1],
            x: ['10%', '-20%', '20%', '-10%', '10%'],
            y: ['0%', '-20%', '10%', '-10%', '0%'],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute top-[20%] left-[30%] w-[60vw] h-[60vh] rounded-[100%]"
          style={{ background: `radial-gradient(ellipse at center, #a855f7 0%, transparent 60%)` }}
          animate={{
            rotate: [0, -90, -180, -270, -360],
            scale: [0.8, 1.1, 1, 1.2, 0.8],
            x: ['0%', '10%', '-10%', '20%', '0%'],
            y: ['10%', '-20%', '20%', '-10%', '10%'],
          }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Content wrapper */}
      <div className="relative z-20 h-full w-full">
        {children}
      </div>
    </div>
  );
}
