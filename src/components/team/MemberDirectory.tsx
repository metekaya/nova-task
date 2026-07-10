import { User } from '../../types';

type MemberDirectoryProps = {
  users: User[];
};

export function MemberDirectory({ users }: MemberDirectoryProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {users.map((user) => (
        <div key={user.id} className="glass-panel rounded-2xl p-5">
          <div className="flex items-center gap-4">
            <img src={user.avatar} alt={user.name} className="h-14 w-14 rounded-2xl object-cover" />
            <div>
              <h3 className="font-display text-lg font-semibold text-white">{user.name}</h3>
              <p className="text-sm text-slate-500">{user.role}</p>
            </div>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl bg-white/5 p-3">
              <p className="text-xs text-slate-500">Timezone</p>
              <p className="mt-1 text-slate-200">{user.timezone}</p>
            </div>
            <div className="rounded-xl bg-white/5 p-3">
              <p className="text-xs text-slate-500">Capacity</p>
              <p className="mt-1 text-slate-200">{user.capacityHours}h</p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {user.skills.map((skill) => (
              <span key={skill} className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300">
                {skill}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
