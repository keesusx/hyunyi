import { useParams, useNavigate } from 'react-router-dom';
import { useQuests } from '../hooks/useQuests';
import { usePet } from '../hooks/usePet';
import { QuestVerification } from '../components/quest/QuestVerification';
import { getQuestById } from '../utils/questLogic';
import './QuestDetailPage.css';

export const QuestDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { completeQuest } = useQuests();
  const { addExp } = usePet();

  const quest = id ? getQuestById(id) : undefined;

  if (!quest) {
    return (
      <div className="quest-detail-page">
        <button className="quest-detail-page__back" onClick={() => navigate(-1)}>← 뒤로</button>
        <p className="quest-detail-page__error">퀘스트를 찾을 수 없습니다.</p>
      </div>
    );
  }

  const handleComplete = (verificationData: string | null) => {
    const result = completeQuest(quest.id, verificationData, 'local-user');
    if (result) {
      addExp(result.expReward);
    }
    setTimeout(() => navigate(-1), 500);
  };

  return (
    <div className="quest-detail-page">
      <button className="quest-detail-page__back" onClick={() => navigate(-1)}>
        ← 뒤로
      </button>

      <div className="quest-detail-page__header">
        <span className="quest-detail-page__icon">{quest.icon}</span>
        <h2 className="quest-detail-page__title">{quest.title}</h2>
        <p className="quest-detail-page__desc">{quest.description}</p>
      </div>

      <div className="quest-detail-page__rewards">
        <div className="quest-detail-page__reward">
          <span>⚡</span>
          <span>{quest.expReward} EXP</span>
        </div>
        <div className="quest-detail-page__reward">
          <span>🪙</span>
          <span>{quest.coinReward} 코인</span>
        </div>
        {quest.badgeId && (
          <div className="quest-detail-page__reward">
            <span>🏅</span>
            <span>뱃지 획득 가능</span>
          </div>
        )}
      </div>

      <QuestVerification quest={quest} onComplete={handleComplete} />
    </div>
  );
};
