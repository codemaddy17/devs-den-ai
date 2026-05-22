import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, KanbanSquare, Bot, BarChart3, StickyNote,
  Settings, User, ChevronLeft, ChevronRight, Sparkles,
} from 'lucide-react';
import { useSidebarStore } from '../../store/sidebarStore';
import { cn } from '../../utils/helpers';

const iconMap = {
  LayoutDashboard, KanbanSquare, Bot, BarChart3, StickyNote, Settings, User,
};

const navItems = [
  { path: '/', label: 'Dashboard', icon: 'LayoutDashboard' },
  { path: '/tasks', label: 'Tasks', icon: 'KanbanSquare' },
  { path: '/ai', label: 'AI Workspace', icon: 'Bot' },
  { path: '/analytics', label: 'Analytics', icon: 'BarChart3' },
  { path: '/notes', label: 'Notes', icon: 'StickyNote' },
];

const bottomItems = [
  { path: '/settings', label: 'Settings', icon: 'Settings' },
  { path: '/profile', label: 'Profile', icon: 'User' },
];

function SidebarLink({ item, isCollapsed }) {
  const Icon = iconMap[item.icon];
  const location = useLocation();
  const isActive = location.pathname === item.path;

  return (
    <NavLink to={item.path} className="block">
      <motion.div
        className={cn(
          'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative',
          isActive
            ? 'bg-primary/10 text-primary'
            : 'text-text-secondary hover:text-text-primary hover:bg-surface-hover'
        )}
        whileHover={{ x: 4 }}
        whileTap={{ scale: 0.98 }}
      >
        {isActive && (
          <motion.div
            layoutId="activeIndicator"
            className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-primary rounded-r-full"
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
          />
        )}
        <Icon
          size={20}
          className={cn(
            'flex-shrink-0 transition-colors duration-200',
            isActive && 'drop-shadow-[0_0_8px_rgba(34,197,94,0.5)]'
          )}
        />
        <AnimatePresence mode="wait">
          {!isCollapsed && (
            <motion.span
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 0.2 }}
              className="text-sm font-medium whitespace-nowrap overflow-hidden"
            >
              {item.label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </NavLink>
  );
}

export default function Sidebar() {
  const { isCollapsed, toggle } = useSidebarStore();

  return (
    <motion.aside
      initial={false}
      animate={{ width: isCollapsed ? 72 : 260 }}
      transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="fixed left-0 top-0 h-screen bg-bg-secondary border-r border-border flex flex-col z-40"
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-border">
        <motion.div
          className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center flex-shrink-0 glow"
          whileHover={{ rotate: 180 }}
          transition={{ duration: 0.5 }}
        >
          <Sparkles size={18} className="text-white" />
        </motion.div>
        <AnimatePresence mode="wait">
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <h1 className="text-lg font-bold whitespace-nowrap">
                Dev's <span className="text-primary">Den</span>
              </h1>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <SidebarLink key={item.path} item={item} isCollapsed={isCollapsed} />
        ))}
      </nav>

      {/* Bottom Items */}
      <div className="px-3 py-4 space-y-1 border-t border-border">
        {bottomItems.map((item) => (
          <SidebarLink key={item.path} item={item} isCollapsed={isCollapsed} />
        ))}
      </div>

      {/* Collapse Button */}
      <button
        onClick={toggle}
        className="absolute -right-3 top-20 w-6 h-6 bg-bg-tertiary border border-border rounded-full flex items-center justify-center hover:bg-surface-hover hover:border-border-hover transition-all duration-200 group"
      >
        <motion.div
          animate={{ rotate: isCollapsed ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <ChevronLeft size={12} className="text-text-secondary group-hover:text-primary" />
        </motion.div>
      </button>
    </motion.aside>
  );
}
