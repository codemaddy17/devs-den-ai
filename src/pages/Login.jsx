import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ArrowRight, GitFork, Globe } from 'lucide-react';
import { fadeInUp } from '../animations/variants';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 2000);
  };

  return (
    <motion.div
      className="w-full max-w-md"
      variants={fadeInUp}
      initial="initial"
      animate="animate"
    >
      <div className="glass rounded-2xl p-8 shadow-2xl">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-text-primary">Welcome back</h2>
          <p className="text-sm text-text-secondary mt-2">Sign in to your Dev's Den account</p>
        </div>

        {/* Social Login */}
        <div className="flex gap-3 mb-6">
          <motion.button
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg glass text-text-secondary text-sm hover:text-text-primary transition-colors cursor-pointer"
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.98 }}
          >
            <GitFork size={18} /> GitHub
          </motion.button>
          <motion.button
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg glass text-text-secondary text-sm hover:text-text-primary transition-colors cursor-pointer"
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.98 }}
          >
            <Globe size={18} /> Google
          </motion.button>
        </div>

        <div className="flex items-center gap-3 mb-6">
          <div className="flex-1 h-px bg-border" />
          <span className="text-xs text-text-muted">or continue with email</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs text-text-secondary block mb-1.5">Email</label>
            <div className="relative">
              <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-bg-tertiary border border-border text-sm text-text-primary placeholder-text-muted outline-none focus:border-primary/40 transition-colors"
                placeholder="you@example.com"
                required
              />
            </div>
          </div>

          <div>
            <label className="text-xs text-text-secondary block mb-1.5">Password</label>
            <div className="relative">
              <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-10 py-2.5 rounded-lg bg-bg-tertiary border border-border text-sm text-text-primary placeholder-text-muted outline-none focus:border-primary/40 transition-colors"
                placeholder="••••••••"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-secondary cursor-pointer"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="w-3.5 h-3.5 rounded border-border accent-primary" />
              <span className="text-xs text-text-secondary">Remember me</span>
            </label>
            <a href="#" className="text-xs text-primary hover:text-primary-dim transition-colors">
              Forgot password?
            </a>
          </div>

          <motion.button
            type="submit"
            disabled={isLoading}
            className="w-full py-2.5 rounded-lg gradient-primary text-white text-sm font-medium flex items-center justify-center gap-2 cursor-pointer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>Sign In <ArrowRight size={16} /></>
            )}
          </motion.button>
        </form>

        <p className="text-center text-xs text-text-muted mt-6">
          Don't have an account?{' '}
          <Link to="/signup" className="text-primary hover:text-primary-dim transition-colors">
            Sign up
          </Link>
        </p>
      </div>
    </motion.div>
  );
}
