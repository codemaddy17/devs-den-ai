import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, Filter, X, Calendar, Tag, AlertCircle } from 'lucide-react';
import { useTaskStore } from '../store/taskStore';
import { staggerContainer, staggerItem } from '../animations/variants';
import { cn } from '../utils/helpers';

const columns = [
  { id: 'todo', label: 'To Do', color: 'text-text-secondary', dotColor: 'bg-text-muted' },
  { id: 'inprogress', label: 'In Progress', color: 'text-warning', dotColor: 'bg-warning' },
  { id: 'done', label: 'Completed', color: 'text-primary', dotColor: 'bg-primary' },
];

const priorityStyles = {
  high: 'text-danger bg-danger/10 border-danger/20',
  medium: 'text-warning bg-warning/10 border-warning/20',
  low: 'text-info bg-info/10 border-info/20',
};

import HoverGlowBorder from '../components/shared/HoverGlowBorder';
import MagneticButton from '../components/shared/MagneticButton';
import { springs } from '../animations/variants';

function TaskCard({ task, onDragStart }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={springs.fluid}
      draggable
      onDragStart={(e) => onDragStart(e, task.id)}
      className="cursor-grab active:cursor-grabbing group mb-3 last:mb-0"
    >
      <HoverGlowBorder className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h4 className="text-sm font-medium text-text-primary group-hover:text-primary transition-colors leading-snug flex-1 mr-2">
            {task.title}
          </h4>
          <span className={cn(
            'text-[10px] font-medium px-2 py-0.5 rounded-full border flex-shrink-0',
            priorityStyles[task.priority]
          )}>
            {task.priority}
          </span>
        </div>
        <p className="text-xs text-text-muted mb-3 line-clamp-2">{task.description}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 flex-wrap">
            {task.tags.slice(0, 2).map((tag) => (
              <span key={tag} className="text-[10px] text-text-secondary px-1.5 py-0.5 rounded bg-bg-tertiary">
                {tag}
              </span>
            ))}
          </div>
          {task.deadline && (
            <div className="flex items-center gap-1 text-[10px] text-text-muted">
              <Calendar size={10} />
              {new Date(task.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </div>
          )}
        </div>
      </HoverGlowBorder>
    </motion.div>
  );
}

function Column({ column, tasks, onDrop, onDragStart }) {
  const [isDragOver, setIsDragOver] = useState(false);

  return (
    <div className="flex-1 min-w-[300px]">
      <div className="flex items-center gap-2 mb-4">
        <div className={cn('w-2.5 h-2.5 rounded-full', column.dotColor)} />
        <h3 className={cn('text-sm font-semibold', column.color)}>{column.label}</h3>
        <span className="text-xs text-text-muted ml-auto bg-bg-tertiary px-2 py-0.5 rounded-full">{tasks.length}</span>
      </div>
      <div
        className={cn(
          'space-y-3 min-h-[200px] rounded-xl p-3 transition-colors duration-200',
          isDragOver ? 'bg-primary/5 border-2 border-dashed border-primary/30' : 'bg-bg-secondary/30'
        )}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragOver(true);
        }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragOver(false);
          onDrop(e, column.id);
        }}
      >
        <AnimatePresence mode="popLayout">
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} onDragStart={onDragStart} />
          ))}
        </AnimatePresence>
        {tasks.length === 0 && (
          <div className="flex items-center justify-center h-32 text-text-muted text-xs">
            Drop tasks here
          </div>
        )}
      </div>
    </div>
  );
}

export default function Tasks() {
  const { searchQuery, setSearchQuery, filterPriority, setFilterPriority, getTasksByStatus, moveTask, addTask } = useTaskStore();
  const [draggedTaskId, setDraggedTaskId] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', description: '', priority: 'medium', deadline: '', tags: '' });

  const handleDragStart = (e, taskId) => {
    setDraggedTaskId(taskId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDrop = (e, newStatus) => {
    if (draggedTaskId) {
      moveTask(draggedTaskId, newStatus);
      setDraggedTaskId(null);
    }
  };

  const handleAddTask = () => {
    if (!newTask.title.trim()) return;
    addTask({
      title: newTask.title,
      description: newTask.description,
      priority: newTask.priority,
      deadline: newTask.deadline,
      status: 'todo',
      tags: newTask.tags.split(',').map(t => t.trim()).filter(Boolean),
    });
    setNewTask({ title: '', description: '', priority: 'medium', deadline: '', tags: '' });
    setShowAddModal(false);
  };

  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={staggerItem} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Tasks</h1>
          <p className="text-sm text-text-secondary mt-1">Manage your workflow with drag & drop</p>
        </div>
        <MagneticButton strength={0.3}>
          <motion.button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg gradient-primary text-white text-sm font-medium glow cursor-pointer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <Plus size={16} /> New Task
          </motion.button>
        </MagneticButton>
      </motion.div>

      {/* Filters */}
      <motion.div variants={staggerItem} className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-md">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tasks..."
            className="w-full pl-9 pr-4 py-2 rounded-lg glass text-sm text-text-primary placeholder-text-muted outline-none focus:border-primary/30 transition-colors"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter size={14} className="text-text-muted" />
          {['all', 'high', 'medium', 'low'].map((p) => (
            <button
              key={p}
              onClick={() => setFilterPriority(p)}
              className={cn(
                'text-xs px-3 py-1.5 rounded-lg transition-all duration-200 capitalize cursor-pointer',
                filterPriority === p
                  ? 'bg-primary/10 text-primary border border-primary/30'
                  : 'glass text-text-secondary hover:text-text-primary'
              )}
            >
              {p}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Kanban Board */}
      <motion.div variants={staggerItem} className="flex gap-6 overflow-x-auto pb-4">
        {columns.map((column) => (
          <Column
            key={column.id}
            column={column}
            tasks={getTasksByStatus(column.id)}
            onDrop={handleDrop}
            onDragStart={handleDragStart}
          />
        ))}
      </motion.div>

      {/* Add Task Modal */}
      <AnimatePresence>
        {showAddModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
              onClick={() => setShowAddModal(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md z-50"
            >
              <div className="glass rounded-xl p-6 shadow-2xl border border-border">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-bold text-text-primary">New Task</h2>
                  <button onClick={() => setShowAddModal(false)} className="text-text-muted hover:text-text-primary cursor-pointer">
                    <X size={18} />
                  </button>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="text-xs text-text-secondary block mb-1.5">Title</label>
                    <input
                      type="text"
                      value={newTask.title}
                      onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-bg-tertiary border border-border text-sm text-text-primary outline-none focus:border-primary/30"
                      placeholder="Task title..."
                    />
                  </div>
                  <div>
                    <label className="text-xs text-text-secondary block mb-1.5">Description</label>
                    <textarea
                      value={newTask.description}
                      onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-bg-tertiary border border-border text-sm text-text-primary outline-none focus:border-primary/30 resize-none h-20"
                      placeholder="Describe the task..."
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-text-secondary block mb-1.5">Priority</label>
                      <select
                        value={newTask.priority}
                        onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg bg-bg-tertiary border border-border text-sm text-text-primary outline-none cursor-pointer"
                      >
                        <option value="high">High</option>
                        <option value="medium">Medium</option>
                        <option value="low">Low</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs text-text-secondary block mb-1.5">Deadline</label>
                      <input
                        type="date"
                        value={newTask.deadline}
                        onChange={(e) => setNewTask({ ...newTask, deadline: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg bg-bg-tertiary border border-border text-sm text-text-primary outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-text-secondary block mb-1.5">Tags (comma separated)</label>
                    <input
                      type="text"
                      value={newTask.tags}
                      onChange={(e) => setNewTask({ ...newTask, tags: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-bg-tertiary border border-border text-sm text-text-primary outline-none focus:border-primary/30"
                      placeholder="frontend, react, ..."
                    />
                  </div>
                  <motion.button
                    onClick={handleAddTask}
                    className="w-full py-2.5 rounded-lg gradient-primary text-white text-sm font-medium cursor-pointer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Create Task
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
