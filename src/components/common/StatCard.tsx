import { LucideIcon } from 'lucide-react';
import { cn } from '../../lib/utils';

type StatCardProps = {
  title: string;
  value: string | number;
  detail: string;
  icon: LucideIcon;
  tone?: 'violet' | 'teal' | 'rose' | 'amber';
};

const toneClasses = {
  violet: 'text-[#A78BFA] bg-[#8B5CF6]/15 border-[#8B5CF6]/20',
  teal: 'text-[#2DD4BF] bg-[#2DD4BF]/15 border-[#2DD4BF]/20',
  rose: 'text-rose-300 bg-rose-400/15 border-rose-400/20',
  amber: 'text-amber-300 bg-amber-400/15 border-amber-400/20',
};

export function StatCard({ title, value, detail, icon: Icon, tone = 'violet' }: StatCardProps) {
  return (
    <div className="glass-panel rounded-2xl p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{title}</p>
          <p className="mt-3 text-3xl font-display font-semibold text-white">{value}</p>
        </div>
        <div className={cn('rounded-2xl border p-3', toneClasses[tone])}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <p className="mt-4 text-sm text-slate-400">{detail}</p>
    </div>
  );
}
