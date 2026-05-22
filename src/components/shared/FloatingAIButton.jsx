import { motion } from 'framer-motion';
import { Bot } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function FloatingAIButton() {
  const navigate = useNavigate();
  const location = useLocation();

  // Don't show on AI page itself
  if (location.pathname === '/ai') return null;

  return (
    <motion.button
      onClick={() => navigate('/ai')}
      className="fixed bottom-6 right-6 w-14 h-14 rounded-full gradient-primary flex items-center justify-center shadow-lg z-50 cursor-pointer pulse-glow"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 20 }}
    >
      <Bot size={24} className="text-white" />
    </motion.button>
  );
}
