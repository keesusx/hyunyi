import { usePet } from '../hooks/usePet';
import { useQuests } from '../hooks/useQuests';
import { BadgeGallery } from '../components/badge/BadgeGallery';
import { LevelBar } from '../components/profile/LevelBar';
import { TitleDisplay } from '../components/profile/TitleDisplay';
import { PetAnimation } from '../components/pet/PetAnimation';
import { getTitleForLevel } from '../utils/levelSystem';
import { getExpForNextLevel } from '../utils/petEvolution';
import './ProfilePage.css';

export const ProfilePage = () => {
  const { pet } = usePet();
  const { completions } = useQuests();

  const title = getTitleForLevel(pet.level);
  const expNeeded = getExpForNextLevel(pet.level);

  return (
    <div className="profile-page">
      <div className="profile-page__card">
        <div className="profile-page__avatar">
          <PetAnimation stage={pet.stage} mood={pet.mood} />
        </div>
        <h2 className="profile-page__name">{pet.name}</h2>
        <TitleDisplay title={title} level={pet.level} />
      </div>

      <div className="profile-page__section">
        <h3 className="profile-page__section-title">레벨 진행도</h3>
        <LevelBar level={pet.level} currentExp={pet.exp} />
        <p className="profile-page__exp-hint">다음 레벨까지 {expNeeded - pet.exp} EXP</p>
      </div>

      <div className="profile-page__stats">
        <div className="profile-page__stat">
          <span className="profile-page__stat-value">{completions.length}</span>
          <span className="profile-page__stat-label">총 퀘스트</span>
        </div>
        <div className="profile-page__stat">
          <span className="profile-page__stat-value">{pet.level}</span>
          <span className="profile-page__stat-label">현재 레벨</span>
        </div>
        <div className="profile-page__stat">
          <span className="profile-page__stat-value">{pet.happiness}%</span>
          <span className="profile-page__stat-label">행복도</span>
        </div>
      </div>

      <BadgeGallery />
    </div>
  );
};
