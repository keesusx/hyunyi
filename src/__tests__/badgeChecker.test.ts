import { checkNewBadges, ALL_BADGES } from '../utils/badgeChecker';
import { QuestCompletion } from '../types/quest';
import { UserBadge } from '../types/badge';

const makeCompletion = (questId: string, index = 0): QuestCompletion => ({
  id: `c-${questId}-${index}`,
  questId,
  userId: 'u1',
  completedAt: Date.now(),
  verificationData: null,
});

describe('checkNewBadges', () => {
  it('awards first-walk badge on first walk completion', () => {
    const completions = [makeCompletion('walk-10')];
    const result = checkNewBadges(completions, [], 1);
    expect(result.map((b) => b.id)).toContain('first-walk');
  });

  it('does not re-award already earned badges', () => {
    const completions = [makeCompletion('walk-10')];
    const existing: UserBadge[] = [{ badgeId: 'first-walk', unlockedAt: Date.now() }];
    const result = checkNewBadges(completions, existing, 1);
    expect(result.map((b) => b.id)).not.toContain('first-walk');
  });

  it('awards recycle-master after 5 recycle completions', () => {
    const completions = Array.from({ length: 5 }, (_, i) => makeCompletion('recycle', i));
    const result = checkNewBadges(completions, [], 1);
    expect(result.map((b) => b.id)).toContain('recycle-master');
  });

  it('does not award recycle-master with fewer than 5 completions', () => {
    const completions = Array.from({ length: 4 }, (_, i) => makeCompletion('recycle', i));
    const result = checkNewBadges(completions, [], 1);
    expect(result.map((b) => b.id)).not.toContain('recycle-master');
  });

  it('awards level-10 badge at level 10', () => {
    const result = checkNewBadges([], [], 10);
    expect(result.map((b) => b.id)).toContain('level-10');
  });

  it('does not award level-10 badge below level 10', () => {
    const result = checkNewBadges([], [], 9);
    expect(result.map((b) => b.id)).not.toContain('level-10');
  });

  it('returns empty array when no conditions met', () => {
    expect(checkNewBadges([], [], 1)).toHaveLength(0);
  });
});

describe('ALL_BADGES', () => {
  it('has unique ids', () => {
    const ids = ALL_BADGES.map((b) => b.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('all badges have required fields', () => {
    ALL_BADGES.forEach((b) => {
      expect(b.id).toBeTruthy();
      expect(b.name).toBeTruthy();
      expect(b.icon).toBeTruthy();
    });
  });
});
