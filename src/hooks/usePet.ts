import { useReducer, useEffect, useCallback } from 'react';
import { Pet, PetMood, PetStage } from '../types/pet';
import {
  getMoodForHappiness,
  calculateHappinessDecay,
  addExpToPet,
} from '../utils/petEvolution';

type PetAction =
  | { type: 'LOAD'; payload: Pet }
  | { type: 'ADD_EXP'; payload: number }
  | { type: 'DECAY_HAPPINESS' }
  | { type: 'SET_NAME'; payload: string };

const DEFAULT_PET: Pet = {
  id: 'my-pet',
  name: '내 친구',
  level: 1,
  exp: 0,
  happiness: 70,
  stage: 'egg' as PetStage,
  mood: 'happy' as PetMood,
  lastFedAt: Date.now(),
};

const STORAGE_KEY = 'quest-app-pet';

const petReducer = (state: Pet, action: PetAction): Pet => {
  switch (action.type) {
    case 'LOAD':
      return action.payload;
    case 'ADD_EXP':
      return addExpToPet(state, action.payload);
    case 'DECAY_HAPPINESS': {
      const decay = calculateHappinessDecay(state.lastFedAt, Date.now());
      const happiness = Math.max(0, state.happiness - decay);
      return { ...state, happiness, mood: getMoodForHappiness(happiness) };
    }
    case 'SET_NAME':
      return { ...state, name: action.payload };
    default:
      return state;
  }
};

interface UsePetReturn {
  pet: Pet;
  addExp: (amount: number) => void;
  setPetName: (name: string) => void;
}

export const usePet = (): UsePetReturn => {
  const [pet, dispatch] = useReducer(petReducer, DEFAULT_PET, () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Pet) : DEFAULT_PET;
    } catch {
      return DEFAULT_PET;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(pet));
    } catch {
      // localStorage not available
    }
  }, [pet]);

  useEffect(() => {
    const interval = setInterval(() => {
      dispatch({ type: 'DECAY_HAPPINESS' });
    }, 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const addExp = useCallback((amount: number) => {
    dispatch({ type: 'ADD_EXP', payload: amount });
  }, []);

  const setPetName = useCallback((name: string) => {
    dispatch({ type: 'SET_NAME', payload: name });
  }, []);

  return { pet, addExp, setPetName };
};
