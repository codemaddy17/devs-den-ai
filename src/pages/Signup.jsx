import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ArrowRight, GitFork, Globe, User } from 'lucide-react';
import { fadeInUp } from '../animations/variants';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 2000);
  };

  const getPasswordStrength = () => {
    if (password.length === 0) return { label: '', color: '', width: '0%' };
    if (password.length < 6) return { label: 'Weak', color: 'bg-danger', width: '25%' };
    if (password.length < 10) return { label: 'Fair', color: 'bg-warning', width: '50%' };
    if (password.match(/[A-Z]/) && password.match(/[0-9]/) && password.match(/[^A-Za-z0-9]/)) {
      return { label: 'Strong', color: 'bg-primary', width: '100%' };
    }
    return { label: 'Good', color: 'bg-info', width: '75%' };
  };

  const strength = getPasswordStrength();

  return (
    <motion.div
      className="w-full max-w-md"
      variants={fadeInUp}
      initial="initial"
      animate="animate"
    >
      <div className="glass rounded-2xl p-8 shadow-2xl">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-text-primary">Create your account</h2>
          <p className="text-sm text-text-secondary mt-2">Start your developer productivity journey</p>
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
            <label className="text-xs text-text-secondary block mb-1.5">Full Name</label>
            <div className="relative">
              <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-bg-tertiary border border-border text-sm text-text-primary placeholder-text-muted outline-none focus:border-primary/40 transition-colors"
                placeholder="John Doe"
                required
              />
            </div>
          </div>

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
            {/* Password Strength */}
            {password.length > 0 && (
              <div className="mt-2">
                <div className="h-1 rounded-full bg-bg-tertiary overflow-hidden">
                  <motion.div
                    className={`h-full rounded-full ${strength.color}`}
                    initial={{ width: '0%' }}
                    animate={{ width: strength.width }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
                <p className={`text-[10px] mt-1 ${strength.color === 'bg-primary' ? 'text-primary' : strength.color === 'bg-danger' ? 'text-danger' : 'text-warning'}`}>
                  {strength.label}
                </p>
              </div>
            )}
          </div>

          <label className="flex items-start gap-2 cursor-pointer">
            <input type="checkbox" className="w-3.5 h-3.5 rounded border-border accent-primary mt-0.5" required />
            <span className="text-xs text-text-secondary leading-relaxed">
              I agree to the <a href="#" className="text-primary">Terms of Service</a> and{' '}
              <a href="#" className="text-primary">Privacy Policy</a>
            </span>
          </label>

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
              <>Create Account <ArrowRight size={16} /></>
            )}
          </motion.button>
        </form>

        <p className="text-center text-xs text-text-muted mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-primary hover:text-primary-dim transition-colors">
            Sign in
          </Link>
        </p>
      </div>
    </motion.div>
  );
}
