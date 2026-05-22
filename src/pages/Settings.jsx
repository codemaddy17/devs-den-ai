import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Moon, Sun, Palette, Bell, BellOff, Keyboard, Monitor,
  Shield, LogOut, ChevronRight, Check
} from 'lucide-react';
import { useThemeStore } from '../store/themeStore';
import { keyboardShortcuts } from '../constants/mockData';
import { staggerContainer, staggerItem } from '../animations/variants';
import { cn } from '../utils/helpers';

const accentColors = [
  { name: 'Green', value: '#22c55e' },
  { name: 'Blue', value: '#3b82f6' },
  { name: 'Purple', value: '#a855f7' },
  { name: 'Pink', value: '#ec4899' },
  { name: 'Orange', value: '#f59e0b' },
  { name: 'Cyan', value: '#06b6d4' },
];

function SettingSection({ title, description, children }) {
  return (
    <div className="glass rounded-xl p-6">
      <h3 className="text-base font-semibold text-text-primary mb-1">{title}</h3>
      {description && <p className="text-xs text-text-muted mb-5">{description}</p>}
      {children}
    </div>
  );
}

function ToggleSetting({ icon: Icon, label, description, enabled, onToggle }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-border/50 last:border-0">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-surface flex items-center justify-center">
          <Icon size={16} className="text-text-secondary" />
        </div>
        <div>
          <p className="text-sm text-text-primary">{label}</p>
          {description && <p className="text-xs text-text-muted mt-0.5">{description}</p>}
        </div>
      </div>
      <button
        onClick={onToggle}
        className={cn(
          'w-11 h-6 rounded-full transition-all duration-300 relative cursor-pointer',
          enabled ? 'bg-primary' : 'bg-bg-tertiary border border-border'
        )}
      >
        <motion.div
          animate={{ x: enabled ? 20 : 2 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          className={cn(
            'w-4 h-4 rounded-full absolute top-1',
            enabled ? 'bg-white' : 'bg-text-muted'
          )}
        />
      </button>
    </div>
  );
}

export default function Settings() {
  const { mode, accentColor, toggleMode, setAccentColor } = useThemeStore();
  const [notifications, setNotifications] = useState({
    push: true,
    email: false,
    sound: true,
    taskReminders: true,
    streakAlerts: true,
  });

  const toggleNotif = (key) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      className="space-y-6 max-w-3xl"
    >
      {/* Header */}
      <motion.div variants={staggerItem}>
        <h1 className="text-2xl font-bold text-text-primary">Settings</h1>
        <p className="text-sm text-text-secondary mt-1">Customize your workspace experience</p>
      </motion.div>

      {/* Appearance */}
      <motion.div variants={staggerItem}>
        <SettingSection title="Appearance" description="Customize the look and feel of your workspace">
          {/* Theme Toggle */}
          <div className="flex items-center justify-between py-3 border-b border-border/50">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-surface flex items-center justify-center">
                {mode === 'dark' ? <Moon size={16} className="text-text-secondary" /> : <Sun size={16} className="text-warning" />}
              </div>
              <div>
                <p className="text-sm text-text-primary">Theme</p>
                <p className="text-xs text-text-muted mt-0.5">Switch between dark and light mode</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {['dark', 'light'].map((t) => (
                <button
                  key={t}
                  onClick={toggleMode}
                  className={cn(
                    'text-xs px-3 py-1.5 rounded-lg capitalize transition-all cursor-pointer',
                    mode === t ? 'bg-primary/10 text-primary border border-primary/30' : 'glass text-text-secondary'
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Accent Color */}
          <div className="py-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-surface flex items-center justify-center">
                <Palette size={16} className="text-text-secondary" />
              </div>
              <div>
                <p className="text-sm text-text-primary">Accent Color</p>
                <p className="text-xs text-text-muted mt-0.5">Choose your preferred accent color</p>
              </div>
            </div>
            <div className="flex items-center gap-3 ml-11">
              {accentColors.map((color) => (
                <motion.button
                  key={color.value}
                  onClick={() => setAccentColor(color.value)}
                  className="relative w-8 h-8 rounded-full cursor-pointer"
                  style={{ backgroundColor: color.value }}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  title={color.name}
                >
                  {accentColor === color.value && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <Check size={14} className="text-white" />
                    </motion.div>
                  )}
                </motion.button>
              ))}
            </div>
          </div>
        </SettingSection>
      </motion.div>

      {/* Notifications */}
      <motion.div variants={staggerItem}>
        <SettingSection title="Notifications" description="Manage your notification preferences">
          <ToggleSetting icon={Bell} label="Push Notifications" description="Receive push notifications" enabled={notifications.push} onToggle={() => toggleNotif('push')} />
          <ToggleSetting icon={Monitor} label="Email Notifications" description="Receive email updates" enabled={notifications.email} onToggle={() => toggleNotif('email')} />
          <ToggleSetting icon={BellOff} label="Sound Effects" description="Play sound on notifications" enabled={notifications.sound} onToggle={() => toggleNotif('sound')} />
          <ToggleSetting icon={Shield} label="Task Reminders" description="Get reminded about upcoming deadlines" enabled={notifications.taskReminders} onToggle={() => toggleNotif('taskReminders')} />
          <ToggleSetting icon={Shield} label="Streak Alerts" description="Get notified about your coding streak" enabled={notifications.streakAlerts} onToggle={() => toggleNotif('streakAlerts')} />
        </SettingSection>
      </motion.div>

      {/* Keyboard Shortcuts */}
      <motion.div variants={staggerItem}>
        <SettingSection title="Keyboard Shortcuts" description="Speed up your workflow with shortcuts">
          <div className="space-y-0">
            {keyboardShortcuts.map((shortcut, i) => (
              <div key={i} className="flex items-center justify-between py-2.5 border-b border-border/50 last:border-0">
                <span className="text-sm text-text-secondary">{shortcut.action}</span>
                <div className="flex items-center gap-1">
                  {shortcut.keys.map((key, j) => (
                    <span key={j}>
                      <kbd className="px-2 py-1 rounded text-xs bg-bg-tertiary border border-border text-text-muted font-mono">
                        {key}
                      </kbd>
                      {j < shortcut.keys.length - 1 && <span className="text-text-muted mx-1 text-xs">+</span>}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </SettingSection>
      </motion.div>

      {/* Danger Zone */}
      <motion.div variants={staggerItem}>
        <div className="glass rounded-xl p-6 border-danger/20">
          <h3 className="text-base font-semibold text-danger mb-1">Danger Zone</h3>
          <p className="text-xs text-text-muted mb-5">Irreversible actions</p>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-text-primary">Sign Out</p>
              <p className="text-xs text-text-muted mt-0.5">Log out of your account</p>
            </div>
            <motion.button
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-danger/30 text-danger text-sm hover:bg-danger/10 transition-colors cursor-pointer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <LogOut size={14} /> Sign Out
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
