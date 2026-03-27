import { useReducer, useCallback } from 'react';
import { UserBadge } from '../types/badge';
import { QuestCompletion } from '../types/quest';
import { ALL_BADGES, checkNewBadges } from '../utils/badgeChecker';

interface BadgeState {
  userBadges: UserBadge[];
  newlyUnlocked: string[];
}

type BadgeAction =
  | { type: 'UNLOCK'; payload: UserBadge[] }
  | { type: 'CLEAR_NEW' };

const STORAGE_KEY = 'quest-app-badges';

const badgeReducer = (state: BadgeState, action: BadgeAction): BadgeState => {
  switch (action.type) {
    case 'UNLOCK':
      return {
        userBadges: [...state.userBadges, ...action.payload],
        newlyUnlocked: action.payload.map((b) => b.badgeId),
      };
    case 'CLEAR_NEW':
      return { ...state, newlyUnlocked: [] };
    default:
      return state;
  }
};

interface UseBadgesReturn {
  userBadges: UserBadge[];
  newlyUnlocked: string[];
  checkAndAwardBadges: (completions: QuestCompletion[], level: number) => void;
  clearNew: () => void;
  getBadgeGallery: () => Array<{ badge: (typeof ALL_BADGES)[number]; unlocked: boolean; unlockedAt?: number }>;
}

export const useBadges = (): UseBadgesReturn => {
  const [state, dispatch] = useReducer(badgeReducer, { userBadges: [], newlyUnlocked: [] }, () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return { userBadges: saved ? (JSON.parse(saved) as UserBadge[]) : [], newlyUnlocked: [] };
    } catch {
      return { userBadges: [], newlyUnlocked: [] };
    }
  });

  const checkAndAwardBadges = useCallback(
    (completions: QuestCompletion[], level: number) => {
      const newBadges = checkNewBadges(completions, state.userBadges, level);
      if (newBadges.length === 0) return;

      const newUserBadges: UserBadge[] = newBadges.map((b) => ({
        badgeId: b.id,
        unlockedAt: Date.now(),
      }));

      dispatch({ type: 'UNLOCK', payload: newUserBadges });

      try {
        const all = [...state.userBadges, ...newUserBadges];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
      } catch {
        // localStorage not available
      }
    },
    [state.userBadges]
  );

  const clearNew = useCallback(() => dispatch({ type: 'CLEAR_NEW' }), []);

  const getBadgeGallery = useCallback(() => {
    const unlockedMap = new Map(state.userBadges.map((ub) => [ub.badgeId, ub.unlockedAt]));
    return ALL_BADGES.map((badge) => ({
      badge,
      unlocked: unlockedMap.has(badge.id),
      unlockedAt: unlockedMap.get(badge.id),
    }));
  }, [state.userBadges]);

  return { userBadges: state.userBadges, newlyUnlocked: state.newlyUnlocked, checkAndAwardBadges, clearNew, getBadgeGallery };
};
