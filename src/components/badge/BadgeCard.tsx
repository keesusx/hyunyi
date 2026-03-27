import { Badge } from '../../types/badge';
import './BadgeCard.css';

interface BadgeCardProps {
  badge: Badge;
  unlocked: boolean;
  unlockedAt?: number;
  isNew?: boolean;
}

export const BadgeCard = ({ badge, unlocked, isNew }: BadgeCardProps) => (
  <div
    className={`badge-card ${unlocked ? 'badge-card--unlocked' : 'badge-card--locked'} ${isNew ? 'badge-card--new' : ''}`}
    title={badge.condition}
  >
    <span className="badge-card__icon">{badge.icon}</span>
    <span className="badge-card__name">{badge.name}</span>
    {!unlocked && <span className="badge-card__lock" aria-hidden="true">🔒</span>}
  </div>
);
