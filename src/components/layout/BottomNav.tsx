import { useLocation, useNavigate } from 'react-router-dom';
import './BottomNav.css';

interface NavItem {
  path: string;
  label: string;
  icon: string;
  activeIcon: string;
}

const navItems: NavItem[] = [
  { path: '/', label: '홈', icon: '🏠', activeIcon: '🏡' },
  { path: '/quests', label: '퀘스트', icon: '📋', activeIcon: '✅' },
  { path: '/profile', label: '프로필', icon: '👤', activeIcon: '👤' },
  { path: '/leaderboard', label: '랭킹', icon: '🏆', activeIcon: '🏆' },
];

export const BottomNav = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="bottom-nav">
      {navItems.map((item) => (
        <button
          key={item.path}
          className={`bottom-nav__item ${isActive(item.path) ? 'bottom-nav__item--active' : ''}`}
          onClick={() => navigate(item.path)}
          aria-label={item.label}
        >
          <span className="bottom-nav__icon">
            {isActive(item.path) ? item.activeIcon : item.icon}
          </span>
          <span className="bottom-nav__label">{item.label}</span>
        </button>
      ))}
    </nav>
  );
};
