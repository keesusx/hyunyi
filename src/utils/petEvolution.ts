import { Pet, PetMood, PetStage } from '../types/pet';

export const getStageForLevel = (level: number): PetStage => {
  if (level < 5) return 'egg';
  if (level < 10) return 'baby';
  if (level < 20) return 'teen';
  return 'adult';
};

export const getMoodForHappiness = (happiness: number): PetMood => {
  if (happiness < 30) return 'sad';
  if (happiness < 60) return 'neutral';
  if (happiness < 90) return 'happy';
  return 'excited';
};

export const calculateHappinessDecay = (lastFedAt: number, now: number): number => {
  const hoursPassed = (now - lastFedAt) / (1000 * 60 * 60);
  const decay = Math.floor(hoursPassed / 6) * 5;
  return Math.max(0, decay);
};

export const getExpForNextLevel = (level: number): number =>
  Math.floor(100 * Math.pow(1.2, level - 1));

export const addExpToPet = (pet: Pet, expGain: number): Pet => {
  let { exp, level, happiness } = pet;
  exp += expGain;

  while (exp >= getExpForNextLevel(level)) {
    exp -= getExpForNextLevel(level);
    level += 1;
  }

  const stage = getStageForLevel(level);
  const newHappiness = Math.min(100, happiness + 10);
  const mood = getMoodForHappiness(newHappiness);

  return { ...pet, exp, level, stage, happiness: newHappiness, mood, lastFedAt: Date.now() };
};
