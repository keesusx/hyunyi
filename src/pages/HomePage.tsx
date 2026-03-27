import { usePet } from '../hooks/usePet';
import { PetDisplay } from '../components/pet/PetDisplay';
import './HomePage.css';

export const HomePage = () => {
  const { pet } = usePet();

  return (
    <div className="home-page">
      <PetDisplay pet={pet} />
      <div className="home-page__section">
        <h2 className="home-page__section-title">오늘의 퀘스트</h2>
        <p className="home-page__hint">퀘스트 탭에서 오늘의 임무를 확인하세요! 🎯</p>
      </div>
    </div>
  );
};
