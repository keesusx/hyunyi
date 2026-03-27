export type QuestType = 'PHOTO' | 'CHECK' | 'TEXT';
export type QuestFrequency = 'DAILY' | 'WEEKLY';

export interface Quest {
  id: string;
  title: string;
  description: string;
  type: QuestType;
  frequency: QuestFrequency;
  expReward: number;
  coinReward: number;
  badgeId: string | null;
  icon: string;
  requiredCount: number;
}

export interface QuestCompletion {
  id: string;
  questId: string;
  userId: string;
  completedAt: number;
  verificationData: string | null;
}

export interface QuestProgress {
  quest: Quest;
  completed: boolean;
  completionCount: number;
}
