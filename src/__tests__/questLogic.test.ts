import {
  DAILY_QUESTS,
  WEEKLY_QUESTS,
  getQuestById,
  getTodayStart,
  getWeekStart,
  isQuestCompletedToday,
  getWeeklyProgress,
  getQuestProgress,
} from '../utils/questLogic';
import { QuestCompletion } from '../types/quest';

const makeCompletion = (questId: string, completedAt: number): QuestCompletion => ({
  id: `test-${questId}-${completedAt}`,
  questId,
  userId: 'test-user',
  completedAt,
  verificationData: null,
});

describe('getQuestById', () => {
  it('finds daily quest by id', () => {
    expect(getQuestById('walk-10')).toBeDefined();
    expect(getQuestById('walk-10')?.title).toBe('10분 산책');
  });

  it('finds weekly quest by id', () => {
    expect(getQuestById('streak-5')).toBeDefined();
  });

  it('returns undefined for unknown id', () => {
    expect(getQuestById('unknown-quest')).toBeUndefined();
  });
});

describe('quest data integrity', () => {
  it('all quests have unique ids', () => {
    const allQuests = [...DAILY_QUESTS, ...WEEKLY_QUESTS];
    const ids = allQuests.map((q) => q.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(ids.length);
  });

  it('all quests have required fields', () => {
    [...DAILY_QUESTS, ...WEEKLY_QUESTS].forEach((q) => {
      expect(q.id).toBeTruthy();
      expect(q.title).toBeTruthy();
      expect(q.expReward).toBeGreaterThan(0);
      expect(q.coinReward).toBeGreaterThan(0);
    });
  });
});

describe('getTodayStart', () => {
  it('returns a timestamp at midnight', () => {
    const start = getTodayStart();
    const d = new Date(start);
    expect(d.getHours()).toBe(0);
    expect(d.getMinutes()).toBe(0);
  });
});

describe('getWeekStart', () => {
  it('returns a Monday', () => {
    const start = getWeekStart();
    const d = new Date(start);
    expect(d.getDay()).toBe(1); // Monday
  });
});

describe('isQuestCompletedToday', () => {
  it('returns true if quest completed today', () => {
    const now = Date.now();
    const completions = [makeCompletion('walk-10', now)];
    expect(isQuestCompletedToday(completions, 'walk-10')).toBe(true);
  });

  it('returns false if quest completed yesterday', () => {
    const yesterday = getTodayStart() - 1000;
    const completions = [makeCompletion('walk-10', yesterday)];
    expect(isQuestCompletedToday(completions, 'walk-10')).toBe(false);
  });

  it('returns false if no completion', () => {
    expect(isQuestCompletedToday([], 'walk-10')).toBe(false);
  });
});

describe('getWeeklyProgress', () => {
  it('counts completions this week', () => {
    const now = Date.now();
    const completions = [
      makeCompletion('streak-5', now),
      makeCompletion('streak-5', now - 86400000),
    ];
    expect(getWeeklyProgress(completions, 'streak-5')).toBe(2);
  });

  it('ignores completions from previous weeks', () => {
    const lastWeek = getWeekStart() - 86400000;
    const completions = [makeCompletion('streak-5', lastWeek)];
    expect(getWeeklyProgress(completions, 'streak-5')).toBe(0);
  });
});

describe('getQuestProgress', () => {
  it('marks quest as completed when count matches required', () => {
    const completions = [makeCompletion('walk-10', Date.now())];
    const progress = getQuestProgress(DAILY_QUESTS, completions);
    const walkProgress = progress.find((p) => p.quest.id === 'walk-10');
    expect(walkProgress?.completed).toBe(true);
  });
});
