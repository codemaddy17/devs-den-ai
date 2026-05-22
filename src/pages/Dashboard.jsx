import { motion } from 'framer-motion';
import { staggerContainer, staggerItem } from '../animations/variants';
import { dashboardStats } from '../constants/mockData';
import StatCard from '../components/dashboard/StatCard';
import CodingChart from '../charts/CodingChart';
import ProductivityChart from '../charts/ProductivityChart';
import TimeDistributionChart from '../charts/TimeDistributionChart';
import ContributionHeatmap from '../charts/ContributionHeatmap';
import SplitTextReveal from '../components/animations/SplitTextReveal';

export default function Dashboard() {
  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      className="space-y-6"
    >
      {/* Page Header */}
      <motion.div variants={staggerItem}>
        <h1 className="text-2xl font-bold text-text-primary">
          <SplitTextReveal text="Dashboard" type="chars" />
        </h1>
        <div className="text-sm text-text-secondary mt-1">
          <SplitTextReveal text="Track your productivity and coding activity" type="words" delay={0.2} />
        </div>
      </motion.div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {dashboardStats.map((stat, index) => (
          <StatCard key={stat.id} stat={stat} index={index} />
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CodingChart />
        <ProductivityChart />
      </div>

      {/* Contribution Heatmap */}
      <ContributionHeatmap />

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <TimeDistributionChart />
        </div>
        <motion.div
          className="lg:col-span-2 glass rounded-xl p-6"
          variants={staggerItem}
        >
          <h3 className="text-sm font-semibold text-text-primary mb-1">Recent Activity</h3>
          <p className="text-xs text-text-muted mb-4">Your latest coding sessions</p>
          <div className="space-y-3">
            {[
              { project: 'devs-den', action: 'Pushed 3 commits', time: '2 hours ago', language: 'React' },
              { project: 'api-gateway', action: 'Merged PR #42', time: '4 hours ago', language: 'Node.js' },
              { project: 'ml-pipeline', action: 'Created branch feature/model', time: '6 hours ago', language: 'Python' },
              { project: 'design-system', action: 'Updated 12 components', time: '1 day ago', language: 'CSS' },
              { project: 'devs-den', action: 'Resolved 5 issues', time: '1 day ago', language: 'React' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="flex items-center gap-4 p-3 rounded-lg hover:bg-surface-hover transition-colors duration-200 group"
              >
                <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-text-primary font-medium">
                    <span className="text-primary">{item.project}</span> — {item.action}
                  </p>
                  <p className="text-xs text-text-muted mt-0.5">{item.time}</p>
                </div>
                <span className="text-xs text-text-secondary px-2 py-0.5 rounded-full bg-surface border border-border">
                  {item.language}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
