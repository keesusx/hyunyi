import { PetMood, PetStage } from '../../types/pet';
import './PetAnimation.css';

interface PetAnimationProps {
  stage: PetStage;
  mood: PetMood;
}

const stageEmoji: Record<PetStage, string> = {
  egg: '🥚',
  baby: '🐣',
  teen: '🐥',
  adult: '🐦',
};

const moodEmoji: Record<PetMood, string> = {
  excited: '✨',
  happy: '💛',
  neutral: '',
  sad: '💧',
};

export const PetAnimation = ({ stage, mood }: PetAnimationProps) => (
  <div className={`pet-animation pet-animation--${stage} pet-animation--${mood}`}>
    <span className="pet-animation__sprite" role="img" aria-label={`${stage} 펫`}>
      {stageEmoji[stage]}
    </span>
    {moodEmoji[mood] && (
      <span className="pet-animation__mood" aria-hidden="true">
        {moodEmoji[mood]}
      </span>
    )}
  </div>
);
