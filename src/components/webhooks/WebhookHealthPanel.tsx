import { summarizeWebhookDelivery } from '../../domain/webhooks';
import { WebhookEndpoint } from '../../types';

type WebhookHealthPanelProps = {
  endpoints: WebhookEndpoint[];
};

export function WebhookHealthPanel({ endpoints }: WebhookHealthPanelProps) {
  return (
    <div className="glass-panel rounded-2xl p-5">
      <h2 className="mb-4 font-display text-lg font-semibold text-white">Webhook health</h2>
      <div className="space-y-3">
        {endpoints.map((endpoint) => (
          <div key={endpoint.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-medium text-white">{endpoint.name}</p>
                <p className="mt-1 font-mono text-xs text-slate-500">{endpoint.url}</p>
              </div>
              <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300">{summarizeWebhookDelivery(endpoint)}</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {endpoint.events.map((event) => <span key={event} className="rounded-full border border-white/10 px-2 py-1 text-xs text-slate-400">{event}</span>)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
