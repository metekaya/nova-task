import { describeSavedView, sortSavedViews } from '../../domain/savedViews';
import { SavedView } from '../../types';

type SavedViewsPanelProps = {
  views: SavedView[];
};

export function SavedViewsPanel({ views }: SavedViewsPanelProps) {
  return (
    <div className="glass-panel rounded-2xl p-5">
      <h2 className="mb-4 font-display text-lg font-semibold text-white">Saved views</h2>
      <div className="space-y-3">
        {sortSavedViews(views).map((view) => (
          <div key={view.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="font-medium text-white">{view.name}</p>
                <p className="mt-1 text-sm text-slate-500">{describeSavedView(view)}</p>
              </div>
              <span className="rounded-full border border-white/10 px-2 py-1 text-xs uppercase tracking-[0.2em] text-slate-500">
                {view.kind}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
