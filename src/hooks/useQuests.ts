import { useReducer, useCallback } from 'react';
import { QuestCompletion, QuestProgress } from '../types/quest';
import {
  DAILY_QUESTS,
  WEEKLY_QUESTS,
  getQuestProgress,
  isQuestCompletedToday,
  getWeeklyProgress,
} from '../utils/questLogic';

interface QuestState {
  completions: QuestCompletion[];
}

type QuestAction =
  | { type: 'COMPLETE'; payload: QuestCompletion }
  | { type: 'LOAD'; payload: QuestCompletion[] };

const STORAGE_KEY = 'quest-app-completions';

const questReducer = (state: QuestState, action: QuestAction): QuestState => {
  switch (action.type) {
    case 'COMPLETE':
      return { completions: [...state.completions, action.payload] };
    case 'LOAD':
      return { completions: action.payload };
    default:
      return state;
  }
};

interface CompleteQuestResult {
  expReward: number;
  coinReward: number;
  badgeId: string | null;
}

interface UseQuestsReturn {
  dailyProgress: QuestProgress[];
  weeklyProgress: QuestProgress[];
  completeQuest: (questId: string, verificationData: string | null, userId: string) => CompleteQuestResult | null;
  completions: QuestCompletion[];
}

export const useQuests = (): UseQuestsReturn => {
  const [state, dispatch] = useReducer(questReducer, { completions: [] }, () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return { completions: saved ? (JSON.parse(saved) as QuestCompletion[]) : [] };
    } catch {
      return { completions: [] };
    }
  });

  const saveCompletions = (completions: QuestCompletion[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completions));
    } catch {
      // localStorage not available
    }
  };

  const completeQuest = useCallback(
    (questId: string, verificationData: string | null, userId: string): CompleteQuestResult | null => {
      const allQuests = [...DAILY_QUESTS, ...WEEKLY_QUESTS];
      const quest = allQuests.find((q) => q.id === questId);
      if (!quest) return null;

      if (quest.frequency === 'DAILY' && isQuestCompletedToday(state.completions, questId)) {
        return null;
      }

      if (quest.frequency === 'WEEKLY') {
        const progress = getWeeklyProgress(state.completions, questId);
        if (progress >= quest.requiredCount) return null;
      }

      const completion: QuestCompletion = {
        id: `${userId}-${questId}-${Date.now()}`,
        questId,
        userId,
        completedAt: Date.now(),
        verificationData,
      };

      const newCompletions = [...state.completions, completion];
      dispatch({ type: 'COMPLETE', payload: completion });
      saveCompletions(newCompletions);

      return {
        expReward: quest.expReward,
        coinReward: quest.coinReward,
        badgeId: quest.badgeId,
      };
    },
    [state.completions]
  );

  const dailyProgress = getQuestProgress(DAILY_QUESTS, state.completions);
  const weeklyProgress = getQuestProgress(WEEKLY_QUESTS, state.completions);

  return { dailyProgress, weeklyProgress, completeQuest, completions: state.completions };
};
