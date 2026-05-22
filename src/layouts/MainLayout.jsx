import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import Sidebar from '../components/layout/Sidebar';
import Topbar from '../components/layout/Topbar';
import CommandPalette from '../components/shared/CommandPalette';
import FloatingAIButton from '../components/shared/FloatingAIButton';
import CustomCursor from '../components/shared/CustomCursor';
import AnimatedBackground from '../components/shared/AnimatedBackground';
import { useSidebarStore } from '../store/sidebarStore';
import { springs } from '../animations/variants';

export default function MainLayout() {
  const { isCollapsed } = useSidebarStore();

  return (
    <div className="min-h-screen bg-transparent relative z-0">
      <CustomCursor />
      <AnimatedBackground />
      <Sidebar />
      <motion.div
        initial={false}
        animate={{ marginLeft: isCollapsed ? 72 : 260 }}
        transition={springs.fluid}
        className="flex flex-col min-h-screen"
      >
        <Topbar />
        <main className="flex-1 p-6 overflow-x-hidden">
          <Outlet />
        </main>
      </motion.div>
      <CommandPalette />
      <FloatingAIButton />
    </div>
  );
}
