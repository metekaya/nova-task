import { calculateFlagExposure, getFlagOwner, summarizeFlagState } from '../../domain/featureFlags';
import { FeatureFlag, User } from '../../types';

type FeatureFlagPanelProps = {
  flags: FeatureFlag[];
  users: User[];
};

export function FeatureFlagPanel({ flags, users }: FeatureFlagPanelProps) {
  return (
    <div className="glass-panel rounded-2xl p-5">
      <h2 className="mb-4 font-display text-lg font-semibold text-white">Feature flags</h2>
      <div className="space-y-3">
        {flags.map((flag) => {
          const owner = getFlagOwner(flag, users);
          return (
            <div key={flag.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-medium text-white">{flag.name}</p>
                  <p className="mt-1 font-mono text-xs text-[#2DD4BF]">{flag.key}</p>
                </div>
                <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300">{summarizeFlagState(flag)}</span>
              </div>
              <p className="mt-3 text-sm text-slate-400">{flag.description}</p>
              <p className="mt-3 text-xs text-slate-500">
                Owner: {owner?.name ?? 'Unknown'} · exposure estimate {calculateFlagExposure(flag, 1200)} users
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
