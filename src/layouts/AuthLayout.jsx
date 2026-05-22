import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import CustomCursor from '../components/shared/CustomCursor';
import AuroraBackground from '../components/animations/AuroraBackground';
import SplitTextReveal from '../components/animations/SplitTextReveal';

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-bg-primary flex relative z-0">
      <CustomCursor />
      
      {/* Left: Branding with Aurora Background */}
      <div className="hidden lg:flex lg:w-1/2 items-center justify-center relative overflow-hidden">
        <AuroraBackground>
          <div className="absolute inset-0 flex flex-col items-center justify-center px-12 z-10">
            <motion.div
              className="w-20 h-20 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-8 glow"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', damping: 20, stiffness: 200 }}
              whileHover={{ rotate: 180, scale: 1.1 }}
            >
              <Sparkles size={36} className="text-white" />
            </motion.div>
            <h1 className="text-5xl font-bold mb-4 text-center">
              <SplitTextReveal text="Dev's " type="words" delay={0.2} />
              <span className="text-primary glow-text">
                <SplitTextReveal text="Den" type="chars" delay={0.4} staggerDuration={0.05} />
              </span>
            </h1>
            <div className="text-text-secondary text-lg max-w-md mx-auto leading-relaxed text-center">
              <SplitTextReveal 
                text="Your AI-powered developer productivity workspace. Build faster, stay focused, ship more." 
                type="words" 
                delay={0.6} 
                staggerDuration={0.03}
              />
            </div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="flex items-center justify-center gap-8 mt-12"
            >
              {[
                { value: '10K+', label: 'Developers' },
                { value: '500K+', label: 'Tasks Done' },
                { value: '99.9%', label: 'Uptime' },
              ].map((stat) => (
                <div key={stat.label} className="text-center bg-bg-primary/30 backdrop-blur-md px-4 py-3 rounded-xl border border-border/50">
                  <p className="text-2xl font-bold text-primary">{stat.value}</p>
                  <p className="text-xs text-text-muted mt-1">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </AuroraBackground>
      </div>

      {/* Right: Auth Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-bg-primary relative z-10">
        <Outlet />
      </div>
    </div>
  );
}
