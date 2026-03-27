import { Badge, UserBadge } from '../types/badge';
import { QuestCompletion } from '../types/quest';

export const ALL_BADGES: Badge[] = [
  {
    id: 'first-walk',
    name: '첫 산책',
    description: '첫 번째 산책 퀘스트를 완료했어요!',
    icon: '🚶',
    condition: '산책 퀘스트 1회 완료',
  },
  {
    id: 'recycle-master',
    name: '분리수거 마스터',
    description: '분리수거 인증을 5회 완료했어요!',
    icon: '♻️',
    condition: '분리수거 퀘스트 5회 완료',
  },
  {
    id: 'photographer',
    name: '사진작가',
    description: '단지 사진을 3번 남겼어요!',
    icon: '📸',
    condition: '사진 퀘스트 3회 완료',
  },
  {
    id: 'social-king',
    name: '소통왕',
    description: '커뮤니티에 글을 5개 작성했어요!',
    icon: '💬',
    condition: '커뮤니티 글 5회 작성',
  },
  {
    id: 'streak-7',
    name: '연속 7일 챌린저',
    description: '7일 연속 퀘스트를 완료했어요!',
    icon: '🔥',
    condition: '주간 연속 퀘스트 완료',
  },
  {
    id: 'level-10',
    name: '성장의 증거',
    description: '레벨 10을 달성했어요!',
    icon: '⭐',
    condition: '레벨 10 달성',
  },
  {
    id: 'level-20',
    name: '단지의 별',
    description: '레벨 20을 달성했어요!',
    icon: '🌟',
    condition: '레벨 20 달성',
  },
];

const countQuestCompletions = (completions: QuestCompletion[], questId: string): number =>
  completions.filter((c) => c.questId === questId).length;

export const checkNewBadges = (
  completions: QuestCompletion[],
  userBadges: UserBadge[],
  level: number
): Badge[] => {
  const earnedIds = new Set(userBadges.map((ub) => ub.badgeId));
  const newBadges: Badge[] = [];

  const check = (id: string, condition: boolean) => {
    if (!earnedIds.has(id) && condition) {
      const badge = ALL_BADGES.find((b) => b.id === id);
      if (badge) newBadges.push(badge);
    }
  };

  check('first-walk', countQuestCompletions(completions, 'walk-10') >= 1);
  check('recycle-master', countQuestCompletions(completions, 'recycle') >= 5);
  check('photographer', countQuestCompletions(completions, 'photo-trail') >= 3);
  check('social-king', countQuestCompletions(completions, 'community-post') >= 5);
  check('streak-7', countQuestCompletions(completions, 'streak-5') >= 1);
  check('level-10', level >= 10);
  check('level-20', level >= 20);

  return newBadges;
};
