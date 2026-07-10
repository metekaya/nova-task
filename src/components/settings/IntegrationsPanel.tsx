import { CheckCircle2, CircleDashed } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { Integration } from '../../types';

type IntegrationsPanelProps = {
  integrations: Integration[];
};

export function IntegrationsPanel({ integrations }: IntegrationsPanelProps) {
  return (
    <div className="glass-panel rounded-2xl p-5">
      <h2 className="mb-4 font-display text-lg font-semibold text-white">Connected integrations</h2>
      <div className="grid gap-3 md:grid-cols-2">
        {integrations.map((integration) => (
          <div key={integration.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-medium text-white">{integration.name}</p>
                <p className="mt-1 text-sm text-slate-500">{integration.provider}</p>
              </div>
              {integration.connected ? (
                <CheckCircle2 className="h-5 w-5 text-[#2DD4BF]" />
              ) : (
                <CircleDashed className="h-5 w-5 text-slate-500" />
              )}
            </div>
            <p className="mt-4 text-xs text-slate-500">
              {integration.lastSyncAt
                ? `Last synced ${formatDistanceToNow(new Date(integration.lastSyncAt), { addSuffix: true })}`
                : 'Not connected yet'}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
