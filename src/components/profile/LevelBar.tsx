import { getExpForLevel } from '../../utils/levelSystem';
import './LevelBar.css';

interface LevelBarProps {
  level: number;
  currentExp: number;
}

export const LevelBar = ({ level, currentExp }: LevelBarProps) => {
  const required = getExpForLevel(level);
  const percentage = Math.min(100, (currentExp / required) * 100);

  return (
    <div className="level-bar">
      <div className="level-bar__labels">
        <span className="level-bar__level">Lv.{level}</span>
        <span className="level-bar__exp">{currentExp} / {required} EXP</span>
        <span className="level-bar__level">Lv.{level + 1}</span>
      </div>
      <div className="level-bar__track">
        <div className="level-bar__fill" style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
};
