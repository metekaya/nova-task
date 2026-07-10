import { ReactNode } from 'react';
import { cn } from '../../lib/utils';

type BadgeProps = {
  children: ReactNode;
  tone?: 'neutral' | 'violet' | 'teal' | 'rose' | 'amber';
};

const tones = {
  neutral: 'bg-white/5 text-slate-300 border-white/10',
  violet: 'bg-[#8B5CF6]/15 text-[#A78BFA] border-[#8B5CF6]/25',
  teal: 'bg-[#2DD4BF]/15 text-[#2DD4BF] border-[#2DD4BF]/25',
  rose: 'bg-rose-400/15 text-rose-300 border-rose-400/25',
  amber: 'bg-amber-400/15 text-amber-300 border-amber-400/25',
};

export function Badge({ children, tone = 'neutral' }: BadgeProps) {
  return (
    <span className={cn('inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium', tones[tone])}>
      {children}
    </span>
  );
}
