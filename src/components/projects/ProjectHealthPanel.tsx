import { AlertCircle, CheckCircle2, CircleDot } from 'lucide-react';
import { calculateProjectCompletion } from '../../domain/taskSelectors';
import { calculateProjectRiskScore, getHealthTone, getProjectHealthSignals } from '../../domain/projectHealth';
import { Project, Task } from '../../types';
import { cn } from '../../lib/utils';

type ProjectHealthPanelProps = {
  projects: Project[];
  tasks: Task[];
};

const toneClasses = {
  good: 'text-[#2DD4BF] bg-[#2DD4BF]/10 border-[#2DD4BF]/20',
  warning: 'text-amber-300 bg-amber-400/10 border-amber-400/20',
  danger: 'text-rose-300 bg-rose-400/10 border-rose-400/20',
};

function HealthIcon({ tone }: { tone: 'good' | 'warning' | 'danger' }) {
  if (tone === 'good') return <CheckCircle2 className="h-4 w-4" />;
  if (tone === 'warning') return <CircleDot className="h-4 w-4" />;
  return <AlertCircle className="h-4 w-4" />;
}

export function ProjectHealthPanel({ projects, tasks }: ProjectHealthPanelProps) {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {projects.map((project) => {
        const riskScore = calculateProjectRiskScore(project, tasks);
        const tone = getHealthTone(riskScore);
        const completion = calculateProjectCompletion(tasks, project);
        const signals = getProjectHealthSignals(project, tasks);

        return (
          <div key={project.id} className="glass-panel rounded-2xl p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{project.key}</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-white">{project.name}</h3>
              </div>
              <div className={cn('flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold', toneClasses[tone])}>
                <HealthIcon tone={tone} />
                {project.health}
              </div>
            </div>

            <p className="mt-3 text-sm leading-6 text-slate-400">{project.description}</p>

            <div className="mt-5">
              <div className="mb-2 flex justify-between text-xs text-slate-500">
                <span>Completion</span>
                <span>{completion}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#2DD4BF]" style={{ width: `${completion}%` }} />
              </div>
            </div>

            <div className="mt-5 space-y-2">
              {signals.map((signal) => (
                <div key={signal.label} className="flex items-center justify-between gap-3 rounded-xl bg-white/5 px-3 py-2 text-xs">
                  <span className="text-slate-400">{signal.label}</span>
                  <span className={toneClasses[signal.severity].split(' ')[0]}>{signal.detail}</span>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
