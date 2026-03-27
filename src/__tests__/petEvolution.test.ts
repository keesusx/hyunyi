import {
  getStageForLevel,
  getMoodForHappiness,
  calculateHappinessDecay,
  getExpForNextLevel,
  addExpToPet,
} from '../utils/petEvolution';
import { Pet } from '../types/pet';

const makePet = (overrides: Partial<Pet> = {}): Pet => ({
  id: 'test',
  name: 'Test Pet',
  level: 1,
  exp: 0,
  happiness: 70,
  stage: 'egg',
  mood: 'happy',
  lastFedAt: Date.now(),
  ...overrides,
});

describe('getStageForLevel', () => {
  it('returns egg for levels 1-4', () => {
    expect(getStageForLevel(1)).toBe('egg');
    expect(getStageForLevel(4)).toBe('egg');
  });

  it('returns baby for levels 5-9', () => {
    expect(getStageForLevel(5)).toBe('baby');
    expect(getStageForLevel(9)).toBe('baby');
  });

  it('returns teen for levels 10-19', () => {
    expect(getStageForLevel(10)).toBe('teen');
    expect(getStageForLevel(19)).toBe('teen');
  });

  it('returns adult for level 20+', () => {
    expect(getStageForLevel(20)).toBe('adult');
    expect(getStageForLevel(50)).toBe('adult');
  });
});

describe('getMoodForHappiness', () => {
  it('returns sad below 30', () => {
    expect(getMoodForHappiness(0)).toBe('sad');
    expect(getMoodForHappiness(29)).toBe('sad');
  });

  it('returns neutral for 30-59', () => {
    expect(getMoodForHappiness(30)).toBe('neutral');
    expect(getMoodForHappiness(59)).toBe('neutral');
  });

  it('returns happy for 60-89', () => {
    expect(getMoodForHappiness(60)).toBe('happy');
    expect(getMoodForHappiness(89)).toBe('happy');
  });

  it('returns excited for 90+', () => {
    expect(getMoodForHappiness(90)).toBe('excited');
    expect(getMoodForHappiness(100)).toBe('excited');
  });
});

describe('calculateHappinessDecay', () => {
  it('returns 0 for recent activity', () => {
    expect(calculateHappinessDecay(Date.now(), Date.now())).toBe(0);
  });

  it('returns positive decay after 6 hours', () => {
    const sixHoursAgo = Date.now() - 6 * 60 * 60 * 1000 - 1000;
    expect(calculateHappinessDecay(sixHoursAgo, Date.now())).toBeGreaterThan(0);
  });

  it('never returns below 0', () => {
    const longAgo = Date.now() - 30 * 24 * 60 * 60 * 1000;
    const result = calculateHappinessDecay(longAgo, Date.now());
    expect(result).toBeGreaterThanOrEqual(0);
  });
});

describe('getExpForNextLevel', () => {
  it('is monotonically increasing', () => {
    for (let i = 1; i < 20; i++) {
      expect(getExpForNextLevel(i + 1)).toBeGreaterThan(getExpForNextLevel(i));
    }
  });
});

describe('addExpToPet', () => {
  it('increases exp', () => {
    const pet = makePet({ exp: 0 });
    const updated = addExpToPet(pet, 30);
    expect(updated.exp).toBe(30);
  });

  it('levels up when exp reaches threshold', () => {
    const pet = makePet({ level: 1, exp: 90 });
    const updated = addExpToPet(pet, 20); // 110 total > 100 threshold
    expect(updated.level).toBe(2);
    expect(updated.exp).toBeLessThan(getExpForNextLevel(2));
  });

  it('increases happiness on exp gain', () => {
    const pet = makePet({ happiness: 50 });
    const updated = addExpToPet(pet, 30);
    expect(updated.happiness).toBeGreaterThan(50);
  });

  it('transitions stage at level milestone', () => {
    const pet = makePet({ level: 4, exp: 170 });
    const updated = addExpToPet(pet, 10);
    expect(updated.stage).toBe('baby');
  });
});
