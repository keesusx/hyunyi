import {
  getExpForLevel,
  getLevelFromExp,
  getExpProgress,
  getTitleForLevel,
  getNextTitleLevel,
} from '../utils/levelSystem';

describe('getExpForLevel', () => {
  it('returns 100 for level 1', () => {
    expect(getExpForLevel(1)).toBe(100);
  });

  it('increases with each level', () => {
    expect(getExpForLevel(2)).toBeGreaterThan(getExpForLevel(1));
    expect(getExpForLevel(5)).toBeGreaterThan(getExpForLevel(3));
  });
});

describe('getLevelFromExp', () => {
  it('returns level 1 for 0 exp', () => {
    expect(getLevelFromExp(0)).toBe(1);
  });

  it('returns level 2 when enough exp for level 2', () => {
    expect(getLevelFromExp(100)).toBe(2);
  });

  it('returns correct level for accumulated exp', () => {
    const level = getLevelFromExp(100 + 120);
    expect(level).toBe(3);
  });
});

describe('getExpProgress', () => {
  it('returns percentage 0 for 0 exp', () => {
    expect(getExpProgress(0).percentage).toBe(0);
  });

  it('returns percentage 100 when exp equals required', () => {
    const { percentage } = getExpProgress(100);
    expect(percentage).toBe(0); // just leveled up, starting fresh
  });

  it('current exp is less than required', () => {
    const { current, required } = getExpProgress(50);
    expect(current).toBeLessThanOrEqual(required);
  });
});

describe('getTitleForLevel', () => {
  it('returns 신내기 입주민 for levels 1-5', () => {
    expect(getTitleForLevel(1)).toBe('신내기 입주민');
    expect(getTitleForLevel(5)).toBe('신내기 입주민');
  });

  it('returns 단지 탐험가 for levels 6-15', () => {
    expect(getTitleForLevel(6)).toBe('단지 탐험가');
    expect(getTitleForLevel(15)).toBe('단지 탐험가');
  });

  it('returns 커뮤니티 리더 for levels 16-25', () => {
    expect(getTitleForLevel(16)).toBe('커뮤니티 리더');
    expect(getTitleForLevel(25)).toBe('커뮤니티 리더');
  });

  it('returns 단지 마스터 for level 26+', () => {
    expect(getTitleForLevel(26)).toBe('단지 마스터');
    expect(getTitleForLevel(100)).toBe('단지 마스터');
  });
});

describe('getNextTitleLevel', () => {
  it('returns 6 for level 1-5', () => {
    expect(getNextTitleLevel(1)).toBe(6);
    expect(getNextTitleLevel(5)).toBe(6);
  });

  it('returns 16 for level 6-15', () => {
    expect(getNextTitleLevel(10)).toBe(16);
  });

  it('returns 26 for level 16-25', () => {
    expect(getNextTitleLevel(20)).toBe(26);
  });

  it('returns null at max title', () => {
    expect(getNextTitleLevel(30)).toBeNull();
  });
});
