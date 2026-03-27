export type PetStage = 'egg' | 'baby' | 'teen' | 'adult';
export type PetMood = 'happy' | 'neutral' | 'sad' | 'excited';

export interface Pet {
  id: string;
  name: string;
  level: number;
  exp: number;
  happiness: number;
  stage: PetStage;
  mood: PetMood;
  lastFedAt: number;
}
