import { FeatureFlag, User } from '../types';

export function getEnabledFlags(flags: FeatureFlag[]) {
  return flags.filter((flag) => flag.enabled);
}

export function getFlagsForProject(flags: FeatureFlag[], projectId: string) {
  return flags.filter((flag) => flag.projectId === projectId);
}

export function calculateFlagExposure(flag: FeatureFlag, totalUsers: number) {
  if (!flag.enabled) return 0;
  return Math.round((flag.rollout / 100) * totalUsers);
}

export function getFlagOwner(flag: FeatureFlag, users: User[]) {
  return users.find((user) => user.id === flag.ownerId) ?? null;
}

export function summarizeFlagState(flag: FeatureFlag) {
  if (!flag.enabled) return 'Disabled';
  if (flag.rollout < 100) return `${flag.rollout}% rollout`;
  return 'Fully enabled';
}
