import { useState } from 'react';
import { useQuests } from '../hooks/useQuests';
import { QuestList } from '../components/quest/QuestList';
import './QuestsPage.css';

type Tab = 'daily' | 'weekly';

export const QuestsPage = () => {
  const [activeTab, setActiveTab] = useState<Tab>('daily');
  const { dailyProgress, weeklyProgress } = useQuests();

  const dailyDone = dailyProgress.filter((q) => q.completed).length;
  const weeklyDone = weeklyProgress.filter((q) => q.completed).length;

  return (
    <div className="quests-page">
      <div className="quests-page__tabs">
        <button
          className={`quests-page__tab ${activeTab === 'daily' ? 'quests-page__tab--active' : ''}`}
          onClick={() => setActiveTab('daily')}
        >
          일일 퀘스트
          <span className="quests-page__badge">{dailyDone}/{dailyProgress.length}</span>
        </button>
        <button
          className={`quests-page__tab ${activeTab === 'weekly' ? 'quests-page__tab--active' : ''}`}
          onClick={() => setActiveTab('weekly')}
        >
          주간 퀘스트
          <span className="quests-page__badge">{weeklyDone}/{weeklyProgress.length}</span>
        </button>
      </div>

      <div className="quests-page__content">
        {activeTab === 'daily' ? (
          <QuestList quests={dailyProgress} emptyMessage="오늘의 퀘스트가 없습니다." />
        ) : (
          <QuestList quests={weeklyProgress} emptyMessage="이번 주 퀘스트가 없습니다." />
        )}
      </div>
    </div>
  );
};
