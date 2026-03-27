import { Pet } from '../../types/pet';
import { PetAnimation } from './PetAnimation';
import { getExpForNextLevel } from '../../utils/petEvolution';
import './PetDisplay.css';

interface PetDisplayProps {
  pet: Pet;
  onNameEdit?: () => void;
}

export const PetDisplay = ({ pet, onNameEdit }: PetDisplayProps) => {
  const expNeeded = getExpForNextLevel(pet.level);
  const expPercent = Math.min(100, (pet.exp / expNeeded) * 100);
  const happinessPercent = pet.happiness;

  return (
    <div className="pet-display">
      <div className="pet-display__animation-area">
        <PetAnimation stage={pet.stage} mood={pet.mood} />
      </div>

      <div className="pet-display__info">
        <div className="pet-display__name-row">
          <span className="pet-display__name">{pet.name}</span>
          {onNameEdit && (
            <button className="pet-display__edit-btn" onClick={onNameEdit} aria-label="이름 변경">
              ✏️
            </button>
          )}
          <span className="pet-display__level">Lv.{pet.level}</span>
        </div>

        <div className="pet-display__bar-group">
          <div className="pet-display__bar-label">
            <span>EXP</span>
            <span>{pet.exp} / {expNeeded}</span>
          </div>
          <div className="pet-display__bar">
            <div
              className="pet-display__bar-fill pet-display__bar-fill--exp"
              style={{ width: `${expPercent}%` }}
            />
          </div>
        </div>

        <div className="pet-display__bar-group">
          <div className="pet-display__bar-label">
            <span>행복도</span>
            <span>{pet.happiness}%</span>
          </div>
          <div className="pet-display__bar">
            <div
              className="pet-display__bar-fill pet-display__bar-fill--happiness"
              style={{ width: `${happinessPercent}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
