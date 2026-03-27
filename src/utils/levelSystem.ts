import { UserTitle } from '../types/user';

export const getExpForLevel = (level: number): number =>
  Math.floor(100 * Math.pow(1.2, level - 1));

export const getLevelFromExp = (totalExp: number): number => {
  let level = 1;
  let remaining = totalExp;
  while (remaining >= getExpForLevel(level)) {
    remaining -= getExpForLevel(level);
    level += 1;
  }
  return level;
};

export const getExpProgress = (
  totalExp: number
): { current: number; required: number; percentage: number } => {
  let level = 1;
  let remaining = totalExp;
  while (remaining >= getExpForLevel(level)) {
    remaining -= getExpForLevel(level);
    level += 1;
  }
  const required = getExpForLevel(level);
  return {
    current: remaining,
    required,
    percentage: Math.min(100, (remaining / required) * 100),
  };
};

export const getTitleForLevel = (level: number): UserTitle => {
  if (level <= 5) return '신내기 입주민';
  if (level <= 15) return '단지 탐험가';
  if (level <= 25) return '커뮤니티 리더';
  return '단지 마스터';
};

export const getNextTitleLevel = (level: number): number | null => {
  if (level <= 5) return 6;
  if (level <= 15) return 16;
  if (level <= 25) return 26;
  return null;
};
