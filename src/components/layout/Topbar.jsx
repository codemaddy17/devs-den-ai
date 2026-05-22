import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Bell, Command, Plus, X, Check, CheckCheck, AlertTriangle, Info, AlertCircle } from 'lucide-react';
import { useCommandStore } from '../../store/commandStore';
import { useNotificationStore } from '../../store/notificationStore';
import { useClickOutside } from '../../hooks';
import { cn, getGreeting } from '../../utils/helpers';
import { mockUser } from '../../constants/mockData';

const notifIcons = {
  success: Check,
  info: Info,
  warning: AlertTriangle,
  error: AlertCircle,
};

const notifColors = {
  success: 'text-primary',
  info: 'text-info',
  warning: 'text-warning',
  error: 'text-danger',
};

export default function Topbar() {
  const { open: openCommand } = useCommandStore();
  const { notifications, isOpen: notifOpen, toggle: toggleNotif, close: closeNotif, markAsRead, markAllAsRead, getUnreadCount } = useNotificationStore();
  const notifRef = useRef(null);
  const unreadCount = getUnreadCount();

  useClickOutside(notifRef, closeNotif);

  return (
    <header className="h-16 bg-bg-secondary/80 backdrop-blur-xl border-b border-border flex items-center justify-between px-6 sticky top-0 z-30">
      {/* Left: Greeting */}
      <div>
        <h2 className="text-sm text-text-secondary">{getGreeting()}</h2>
        <p className="text-base font-semibold text-text-primary">{mockUser.name}</p>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-3">
        {/* Search / Command Palette Trigger */}
        <motion.button
          onClick={openCommand}
          className="flex items-center gap-2 px-3 py-2 rounded-lg glass glass-hover text-text-secondary text-sm cursor-pointer"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Search size={16} />
          <span className="hidden md:inline">Search...</span>
          <kbd className="hidden md:flex items-center gap-1 px-1.5 py-0.5 rounded text-xs bg-bg-tertiary border border-border text-text-muted">
            <Command size={10} />K
          </kbd>
        </motion.button>

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <motion.button
            onClick={toggleNotif}
            className="relative p-2 rounded-lg glass glass-hover text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
            whileTap={{ scale: 0.95 }}
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-primary rounded-full text-[10px] font-bold text-black flex items-center justify-center"
              >
                {unreadCount}
              </motion.span>
            )}
          </motion.button>

          <AnimatePresence>
            {notifOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="absolute right-0 top-12 w-80 glass rounded-xl shadow-2xl border border-border overflow-hidden"
              >
                <div className="flex items-center justify-between px-4 py-3 border-b border-border">
                  <h3 className="text-sm font-semibold">Notifications</h3>
                  <button
                    onClick={markAllAsRead}
                    className="text-xs text-primary hover:text-primary-dim transition-colors cursor-pointer"
                  >
                    <CheckCheck size={14} />
                  </button>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.map((notif) => {
                    const NotifIcon = notifIcons[notif.type];
                    return (
                      <motion.div
                        key={notif.id}
                        onClick={() => markAsRead(notif.id)}
                        className={cn(
                          'px-4 py-3 border-b border-border/50 cursor-pointer transition-colors hover:bg-surface-hover',
                          !notif.read && 'bg-primary/[0.03]'
                        )}
                        whileHover={{ x: 2 }}
                      >
                        <div className="flex items-start gap-3">
                          <NotifIcon size={16} className={cn('mt-0.5 flex-shrink-0', notifColors[notif.type])} />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-text-primary">{notif.title}</p>
                            <p className="text-xs text-text-secondary mt-0.5 truncate">{notif.message}</p>
                            <p className="text-xs text-text-muted mt-1">{notif.time}</p>
                          </div>
                          {!notif.read && (
                            <div className="w-2 h-2 bg-primary rounded-full mt-1.5 flex-shrink-0" />
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* User Avatar */}
        <motion.div
          className="w-9 h-9 rounded-full gradient-primary flex items-center justify-center text-white text-sm font-bold cursor-pointer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {mockUser.name.split(' ').map(n => n[0]).join('')}
        </motion.div>
      </div>
    </header>
  );
}
