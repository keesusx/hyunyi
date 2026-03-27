import { useLocation } from 'react-router-dom';
import './Header.css';

const pageTitles: Record<string, string> = {
  '/': '단지 퀘스트',
  '/quests': '퀘스트',
  '/profile': '내 프로필',
  '/leaderboard': '랭킹',
};

export const Header = () => {
  const location = useLocation();
  const isQuestDetail = location.pathname.startsWith('/quest/');
  const title = isQuestDetail ? '퀘스트 상세' : (pageTitles[location.pathname] ?? '단지 퀘스트');

  return (
    <header className="header">
      <div className="header__content">
        <span className="header__icon">🏘️</span>
        <h1 className="header__title">{title}</h1>
      </div>
    </header>
  );
};
