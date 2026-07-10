import { Board } from '../components/board/Board';
import { StatCard } from '../components/common/StatCard';
import { ProjectHealthPanel } from '../components/projects/ProjectHealthPanel';
import { SprintProgress } from '../components/projects/SprintProgress';
import { useDashboardMetrics } from '../hooks/useDashboardMetrics';
import { mockProjects, mockSprints, mockTasks, mockUsers } from '../mockData';
import { CheckCircle2, Clock3, Filter, FolderKanban, Plus, ShieldAlert, SlidersHorizontal } from 'lucide-react';
import { motion } from 'motion/react';

export function Dashboard() {
  const metrics = useDashboardMetrics(mockTasks, mockProjects, mockUsers);

  return (
    <div className="flex h-full flex-col pt-4">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between mb-8"
      >
        <div>
          <h1 className="text-2xl font-light tracking-tight text-white flex items-center mb-1">
            Product Design
            <span className="text-slate-500 mx-2 text-sm">/</span>
            <span className="text-sm font-medium uppercase tracking-widest text-[#8B5CF6]">
              Q4 Sprint
            </span>
          </h1>
          <p className="text-sm text-slate-400">Manage tasks and track project progression.</p>
        </div>
        
        <div className="flex items-center gap-4">
          <button className="glass-button px-4 py-2 rounded-xl flex items-center gap-2 text-slate-300 hover:text-white">
            <Filter className="w-4 h-4" />
            <span className="font-medium text-sm">Filter</span>
          </button>
          
          <button className="glass-button px-4 py-2 rounded-xl flex items-center gap-2 text-slate-300 hover:text-white">
            <SlidersHorizontal className="w-4 h-4" />
            <span className="font-medium text-sm">Display</span>
          </button>

          <button className="bg-[#8B5CF6] hover:bg-[#7C3AED] px-5 py-2.5 rounded-lg flex items-center gap-2 text-white shadow-lg shadow-[#8B5CF6]/20 transition-all duration-300 text-sm font-medium">
            <Plus className="w-4 h-4" />
            <span>New Task</span>
          </button>
        </div>
      </motion.div>

      <div className="mb-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Completion" value={`${metrics.completionRate}%`} detail={`${metrics.completedTasks}/${metrics.totalTasks} tasks closed`} icon={CheckCircle2} tone="teal" />
        <StatCard title="Overdue" value={metrics.overdueTasks} detail="Needs triage today" icon={ShieldAlert} tone="rose" />
        <StatCard title="Upcoming" value={metrics.upcomingTasks} detail="Due in the next week" icon={Clock3} tone="amber" />
        <StatCard title="Projects" value={metrics.activeProjects} detail={`${metrics.overloadedUsers} overloaded teammate(s)`} icon={FolderKanban} tone="violet" />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="min-h-[560px] flex-1 overflow-hidden"
      >
        <Board />
      </motion.div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[minmax(0,1fr)_420px]">
        <ProjectHealthPanel projects={mockProjects} tasks={mockTasks} />
        <SprintProgress sprints={mockSprints} tasks={mockTasks} />
      </div>
    </div>
  );
}
