import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import * as Icons from 'lucide-react';
import { useCommandStore } from '../../store/commandStore';
import { useSidebarStore } from '../../store/sidebarStore';
import { useThemeStore } from '../../store/themeStore';
import { commandActions } from '../../constants/mockData';
import { cn } from '../../utils/helpers';

export default function CommandPalette() {
  const { isOpen, close } = useCommandStore();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const { toggle: toggleSidebar } = useSidebarStore();
  const { toggleMode } = useThemeStore();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        useCommandStore.getState().toggle();
      }
      if (e.key === 'Escape') {
        close();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [close]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const filteredActions = commandActions.filter((action) =>
    action.label.toLowerCase().includes(query.toLowerCase())
  );

  const handleAction = (action) => {
    if (action.type === 'navigation') {
      navigate(action.path);
    } else if (action.id === 'toggle-sidebar') {
      toggleSidebar();
    } else if (action.id === 'toggle-theme') {
      toggleMode();
    }
    close();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={close}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[20%] left-1/2 -translate-x-1/2 w-full max-w-lg z-50"
          >
            <div className="glass rounded-xl shadow-2xl border border-border overflow-hidden">
              {/* Search Input */}
              <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
                <Search size={18} className="text-text-muted flex-shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Type a command or search..."
                  className="flex-1 bg-transparent text-sm text-text-primary placeholder-text-muted outline-none"
                />
                <kbd className="px-1.5 py-0.5 rounded text-xs bg-bg-tertiary border border-border text-text-muted">
                  ESC
                </kbd>
              </div>

              {/* Results */}
              <div className="max-h-80 overflow-y-auto p-2">
                {filteredActions.length === 0 ? (
                  <div className="text-center py-8 text-text-muted text-sm">
                    No results found
                  </div>
                ) : (
                  filteredActions.map((action) => {
                    const Icon = Icons[action.icon] || Search;
                    return (
                      <motion.button
                        key={action.id}
                        onClick={() => handleAction(action)}
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-text-secondary hover:bg-surface-hover hover:text-text-primary transition-all duration-150 group cursor-pointer"
                        whileHover={{ x: 4 }}
                      >
                        <Icon size={16} className="flex-shrink-0 group-hover:text-primary transition-colors" />
                        <span className="flex-1 text-left text-sm">{action.label}</span>
                        {action.shortcut && (
                          <span className="text-xs text-text-muted font-mono">{action.shortcut}</span>
                        )}
                        <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 text-primary transition-opacity" />
                      </motion.button>
                    );
                  })
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
