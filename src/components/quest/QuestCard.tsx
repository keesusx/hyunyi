import { useNavigate } from 'react-router-dom';
import { QuestProgress } from '../../types/quest';
import './QuestCard.css';

interface QuestCardProps {
  progress: QuestProgress;
}

const typeLabel: Record<string, string> = {
  PHOTO: '📷 사진',
  CHECK: '✅ 체크',
  TEXT: '✍️ 글',
};

export const QuestCard = ({ progress }: QuestCardProps) => {
  const navigate = useNavigate();
  const { quest, completed, completionCount } = progress;

  return (
    <button
      className={`quest-card ${completed ? 'quest-card--completed' : ''}`}
      onClick={() => navigate(`/quest/${quest.id}`)}
      disabled={completed}
    >
      <span className="quest-card__icon">{quest.icon}</span>
      <div className="quest-card__body">
        <div className="quest-card__title-row">
          <span className="quest-card__title">{quest.title}</span>
          <span className={`quest-card__type quest-card__type--${quest.type.toLowerCase()}`}>
            {typeLabel[quest.type]}
          </span>
        </div>
        <p className="quest-card__desc">{quest.description}</p>
        {quest.requiredCount > 1 && (
          <p className="quest-card__progress">
            진행: {completionCount} / {quest.requiredCount}
          </p>
        )}
        <div className="quest-card__rewards">
          <span className="quest-card__reward">⚡ {quest.expReward} EXP</span>
          <span className="quest-card__reward">🪙 {quest.coinReward}</span>
        </div>
      </div>
      {completed && <span className="quest-card__done">완료 ✅</span>}
    </button>
  );
};
