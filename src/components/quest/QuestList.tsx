import { QuestProgress } from '../../types/quest';
import { QuestCard } from './QuestCard';
import './QuestList.css';

interface QuestListProps {
  quests: QuestProgress[];
  emptyMessage: string;
}

export const QuestList = ({ quests, emptyMessage }: QuestListProps) => {
  if (quests.length === 0) {
    return <p className="quest-list__empty">{emptyMessage}</p>;
  }

  return (
    <div className="quest-list">
      {quests.map((progress) => (
        <QuestCard key={progress.quest.id} progress={progress} />
      ))}
    </div>
  );
};
