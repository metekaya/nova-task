import { Bot, PauseCircle, PlayCircle } from 'lucide-react';
import { AutomationRule } from '../../types';

type AutomationRulesPanelProps = {
  rules: AutomationRule[];
};

export function AutomationRulesPanel({ rules }: AutomationRulesPanelProps) {
  return (
    <div className="glass-panel rounded-2xl p-5">
      <div className="mb-4 flex items-center gap-3">
        <div className="rounded-xl bg-[#8B5CF6]/15 p-2 text-[#A78BFA]">
          <Bot className="h-5 w-5" />
        </div>
        <div>
          <h2 className="font-display text-lg font-semibold text-white">Automation rules</h2>
          <p className="text-sm text-slate-500">Lightweight workflow automation for task hygiene.</p>
        </div>
      </div>
      <div className="space-y-3">
        {rules.map((rule) => (
          <div key={rule.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-medium text-white">{rule.name}</p>
                <p className="mt-2 text-sm text-slate-400">When {rule.trigger}, then {rule.action}.</p>
              </div>
              {rule.enabled ? (
                <PlayCircle className="h-5 w-5 flex-shrink-0 text-[#2DD4BF]" />
              ) : (
                <PauseCircle className="h-5 w-5 flex-shrink-0 text-slate-500" />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
