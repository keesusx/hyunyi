import { Quest, QuestCompletion, QuestProgress } from '../types/quest';

export const DAILY_QUESTS: Quest[] = [
  {
    id: 'walk-10',
    title: '10분 산책',
    description: '단지 내에서 10분 이상 산책하고 완료를 인증하세요.',
    type: 'CHECK',
    frequency: 'DAILY',
    expReward: 30,
    coinReward: 10,
    badgeId: 'first-walk',
    icon: '🚶',
    requiredCount: 1,
  },
  {
    id: 'recycle',
    title: '분리수거 인증',
    description: '분리수거함에 올바르게 버리는 모습을 사진으로 인증하세요.',
    type: 'PHOTO',
    frequency: 'DAILY',
    expReward: 40,
    coinReward: 15,
    badgeId: 'recycle-master',
    icon: '♻️',
    requiredCount: 1,
  },
  {
    id: 'photo-trail',
    title: '단지 산책로 사진',
    description: '단지 산책로의 아름다운 풍경을 사진으로 남겨보세요.',
    type: 'PHOTO',
    frequency: 'DAILY',
    expReward: 50,
    coinReward: 20,
    badgeId: 'photographer',
    icon: '📸',
    requiredCount: 1,
  },
  {
    id: 'community-post',
    title: '커뮤니티 글 작성',
    description: '단지 커뮤니티에 이웃과 공유하고 싶은 이야기를 적어보세요.',
    type: 'TEXT',
    frequency: 'DAILY',
    expReward: 35,
    coinReward: 12,
    badgeId: 'social-king',
    icon: '💬',
    requiredCount: 1,
  },
];

export const WEEKLY_QUESTS: Quest[] = [
  {
    id: 'streak-5',
    title: '5일 연속 산책',
    description: '이번 주에 5일 이상 산책 퀘스트를 완료하세요.',
    type: 'CHECK',
    frequency: 'WEEKLY',
    expReward: 200,
    coinReward: 100,
    badgeId: 'streak-7',
    icon: '🔥',
    requiredCount: 5,
  },
  {
    id: 'greet-neighbors',
    title: '이웃에게 인사하기',
    description: '엘리베이터나 복도에서 이웃에게 먼저 인사해보세요.',
    type: 'CHECK',
    frequency: 'WEEKLY',
    expReward: 150,
    coinReward: 80,
    badgeId: null,
    icon: '👋',
    requiredCount: 3,
  },
];

export const getQuestById = (id: string): Quest | undefined =>
  [...DAILY_QUESTS, ...WEEKLY_QUESTS].find((q) => q.id === id);

export const getTodayStart = (): number => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.getTime();
};

export const getWeekStart = (): number => {
  const d = new Date();
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  d.setDate(diff);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
};

export const isQuestCompletedToday = (
  completions: QuestCompletion[],
  questId: string
): boolean => {
  const todayStart = getTodayStart();
  return completions.some(
    (c) => c.questId === questId && c.completedAt >= todayStart
  );
};

export const getWeeklyProgress = (
  completions: QuestCompletion[],
  questId: string
): number => {
  const weekStart = getWeekStart();
  return completions.filter(
    (c) => c.questId === questId && c.completedAt >= weekStart
  ).length;
};

export const getQuestProgress = (
  quests: Quest[],
  completions: QuestCompletion[]
): QuestProgress[] =>
  quests.map((quest) => {
    const completionCount =
      quest.frequency === 'DAILY'
        ? isQuestCompletedToday(completions, quest.id) ? 1 : 0
        : getWeeklyProgress(completions, quest.id);

    return {
      quest,
      completed: completionCount >= quest.requiredCount,
      completionCount,
    };
  });
