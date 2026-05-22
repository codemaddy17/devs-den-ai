import { motion } from 'framer-motion';
import {
  MapPin, Calendar, GitBranch, Star, Award, Code,
  ExternalLink, GitFork, MessageCircle, Briefcase, Mail
} from 'lucide-react';
import { mockUser } from '../constants/mockData';
import { useAnimatedCounter } from '../hooks';
import { staggerContainer, staggerItem } from '../animations/variants';
import ContributionHeatmap from '../charts/ContributionHeatmap';
import AnimatedTooltip from '../components/animations/AnimatedTooltip';

function ProfileStat({ label, value, index }) {
  const animated = useAnimatedCounter(value, 1200 + index * 150);
  return (
    <div className="text-center">
      <p className="text-xl font-bold text-text-primary">{animated.toLocaleString()}</p>
      <p className="text-xs text-text-muted mt-0.5">{label}</p>
    </div>
  );
}

export default function Profile() {
  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      className="space-y-6 max-w-4xl"
    >
      {/* Profile Card */}
      <motion.div variants={staggerItem} className="glass rounded-xl overflow-hidden">
        {/* Banner */}
        <div className="h-32 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-bg-secondary to-primary/5" />
          <div className="absolute top-8 left-12 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-4 right-8 w-48 h-48 bg-primary/5 rounded-full blur-2xl" />
        </div>

        {/* Profile Info */}
        <div className="px-8 pb-8 -mt-12 relative">
          <div className="flex flex-col sm:flex-row sm:items-end gap-6">
            {/* Avatar */}
            <motion.div
              className="w-24 h-24 rounded-2xl gradient-primary flex items-center justify-center text-3xl font-bold text-white border-4 border-bg-secondary glow"
              whileHover={{ scale: 1.05 }}
            >
              {mockUser.name.split(' ').map(n => n[0]).join('')}
            </motion.div>

            <div className="flex-1">
              <h1 className="text-2xl font-bold text-text-primary">{mockUser.name}</h1>
              <p className="text-sm text-primary font-medium">{mockUser.role}</p>
              <p className="text-sm text-text-secondary mt-2 max-w-xl">{mockUser.bio}</p>
            </div>

            <motion.button
              className="px-4 py-2 rounded-lg glass text-sm text-text-secondary hover:text-text-primary transition-colors cursor-pointer self-start"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Edit Profile
            </motion.button>
          </div>

          {/* Meta */}
          <div className="flex items-center gap-6 mt-6 flex-wrap">
            <div className="flex items-center gap-1.5 text-xs text-text-muted">
              <Mail size={14} /> {mockUser.email}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-text-muted">
              <Calendar size={14} /> Joined {new Date(mockUser.joinedDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-text-muted">
              <MapPin size={14} /> Remote
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3 mt-4">
            {[
              { icon: GitFork, label: 'GitHub', description: '@johndoe' },
              { icon: MessageCircle, label: 'Twitter', description: '@johndoe_dev' },
              { icon: Briefcase, label: 'LinkedIn', description: '/in/johndoe' },
            ].map(({ icon: Icon, label, description }) => (
              <AnimatedTooltip key={label} item={{ name: label, description }}>
                <motion.button
                  className="w-9 h-9 rounded-lg glass flex items-center justify-center text-text-secondary hover:text-primary transition-colors cursor-pointer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon size={16} />
                </motion.button>
              </AnimatedTooltip>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div variants={staggerItem} className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Commits', value: mockUser.stats.totalCommits },
          { label: 'Projects', value: mockUser.stats.totalProjects },
          { label: 'Day Streak', value: mockUser.stats.streak },
          { label: 'Contributions', value: mockUser.stats.contributions },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            className="glass rounded-xl p-5 text-center"
            whileHover={{ y: -2, boxShadow: '0 0 20px rgba(34, 197, 94, 0.1)' }}
          >
            <ProfileStat {...stat} index={i} />
          </motion.div>
        ))}
      </motion.div>

      {/* Skills */}
      <motion.div variants={staggerItem} className="glass rounded-xl p-6">
        <h3 className="text-sm font-semibold text-text-primary mb-4">Skills & Technologies</h3>
        <div className="flex flex-wrap gap-2">
          {mockUser.skills.map((skill, i) => (
            <motion.span
              key={skill}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + i * 0.05 }}
              whileHover={{ scale: 1.08, y: -2 }}
              className="px-3 py-1.5 rounded-lg bg-primary/10 text-primary text-xs font-medium border border-primary/20 cursor-default"
            >
              {skill}
            </motion.span>
          ))}
        </div>
      </motion.div>

      {/* Contribution Heatmap */}
      <ContributionHeatmap />

      {/* Achievements */}
      <motion.div variants={staggerItem} className="glass rounded-xl p-6">
        <h3 className="text-sm font-semibold text-text-primary mb-4">Achievements</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { icon: '🔥', title: 'On Fire', desc: '30-day coding streak', unlocked: false },
            { icon: '⭐', title: 'Rising Star', desc: '100 tasks completed', unlocked: true },
            { icon: '🚀', title: 'Launcher', desc: '5 projects shipped', unlocked: true },
            { icon: '🧠', title: 'AI Explorer', desc: '50 AI interactions', unlocked: true },
            { icon: '📝', title: 'Note Taker', desc: '25 notes created', unlocked: false },
            { icon: '🎯', title: 'Focused', desc: '100 focus hours', unlocked: false },
          ].map((badge, i) => (
            <motion.div
              key={badge.title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.08 }}
              className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${
                badge.unlocked
                  ? 'border-primary/20 bg-primary/5'
                  : 'border-border bg-bg-tertiary/50 opacity-50'
              }`}
            >
              <span className="text-2xl">{badge.icon}</span>
              <div>
                <p className="text-sm font-medium text-text-primary">{badge.title}</p>
                <p className="text-xs text-text-muted">{badge.desc}</p>
              </div>
              {badge.unlocked && <Check size={14} className="text-primary ml-auto" />}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
