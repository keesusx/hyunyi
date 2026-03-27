import { UserTitle } from '../../types/user';
import { getNextTitleLevel } from '../../utils/levelSystem';
import './TitleDisplay.css';

interface TitleDisplayProps {
  title: UserTitle;
  level: number;
}

const titleColors: Record<UserTitle, string> = {
  '신내기 입주민': '#A8D8EA',
  '단지 탐험가': '#AA96DA',
  '커뮤니티 리더': '#FCBAD3',
  '단지 마스터': '#FFD700',
};

const titleEmojis: Record<UserTitle, string> = {
  '신내기 입주민': '🏠',
  '단지 탐험가': '🗺️',
  '커뮤니티 리더': '⭐',
  '단지 마스터': '👑',
};

export const TitleDisplay = ({ title, level }: TitleDisplayProps) => {
  const nextLevel = getNextTitleLevel(level);
  const color = titleColors[title];

  return (
    <div className="title-display">
      <div className="title-display__badge" style={{ '--title-color': color } as React.CSSProperties}>
        <span className="title-display__emoji">{titleEmojis[title]}</span>
        <span className="title-display__name">{title}</span>
      </div>
      {nextLevel && (
        <p className="title-display__next">
          다음 칭호까지 Lv.{nextLevel}
        </p>
      )}
    </div>
  );
};
