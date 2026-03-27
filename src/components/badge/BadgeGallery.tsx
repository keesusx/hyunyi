import { useBadges } from '../../hooks/useBadges';
import { BadgeCard } from './BadgeCard';
import './BadgeGallery.css';

export const BadgeGallery = () => {
  const { getBadgeGallery, newlyUnlocked } = useBadges();
  const gallery = getBadgeGallery();
  const unlockedCount = gallery.filter((g) => g.unlocked).length;

  const sorted = [...gallery].sort((a, b) => {
    if (a.unlocked && !b.unlocked) return -1;
    if (!a.unlocked && b.unlocked) return 1;
    return 0;
  });

  return (
    <div className="badge-gallery">
      <div className="badge-gallery__header">
        <span className="badge-gallery__title">🏅 뱃지</span>
        <span className="badge-gallery__count">{unlockedCount} / {gallery.length}</span>
      </div>
      <div className="badge-gallery__grid">
        {sorted.map(({ badge, unlocked, unlockedAt }) => (
          <BadgeCard
            key={badge.id}
            badge={badge}
            unlocked={unlocked}
            unlockedAt={unlockedAt}
            isNew={newlyUnlocked.includes(badge.id)}
          />
        ))}
      </div>
    </div>
  );
};
