import { BellRing } from 'lucide-react';
import { getUnreadNotifications, sortNotifications } from '../../domain/notifications';
import { Notification } from '../../types';

type NotificationCenterProps = {
  notifications: Notification[];
  userId: string;
};

const severityClasses = {
  critical: 'border-rose-400/30 bg-rose-400/10 text-rose-200',
  warning: 'border-amber-400/30 bg-amber-400/10 text-amber-200',
  success: 'border-[#2DD4BF]/30 bg-[#2DD4BF]/10 text-[#2DD4BF]',
  info: 'border-[#8B5CF6]/30 bg-[#8B5CF6]/10 text-[#A78BFA]',
};

export function NotificationCenter({ notifications, userId }: NotificationCenterProps) {
  const unread = getUnreadNotifications(notifications, userId);
  const sorted = sortNotifications(notifications.filter((notification) => notification.userId === userId));

  return (
    <div className="glass-panel rounded-2xl p-5">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <BellRing className="h-5 w-5 text-[#2DD4BF]" />
          <h2 className="font-display text-lg font-semibold text-white">Notifications</h2>
        </div>
        <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-400">{unread.length} unread</span>
      </div>
      <div className="space-y-3">
        {sorted.map((notification) => (
          <div key={notification.id} className={`rounded-2xl border p-4 ${severityClasses[notification.severity]}`}>
            <p className="font-medium">{notification.title}</p>
            <p className="mt-2 text-sm opacity-80">{notification.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
