import './LeaderboardPage.css';

interface MockEntry {
  rank: number;
  name: string;
  level: number;
  weeklyExp: number;
  isMe?: boolean;
}

const MOCK_ENTRIES: MockEntry[] = [
  { rank: 1, name: '김철수', level: 18, weeklyExp: 420 },
  { rank: 2, name: '이영희', level: 15, weeklyExp: 380 },
  { rank: 3, name: '박민준', level: 13, weeklyExp: 310 },
  { rank: 4, name: '나 (게스트)', level: 1, weeklyExp: 0, isMe: true },
  { rank: 5, name: '최수진', level: 11, weeklyExp: 270 },
  { rank: 6, name: '홍길동', level: 9, weeklyExp: 230 },
];

const rankEmoji = ['🥇', '🥈', '🥉'];

export const LeaderboardPage = () => (
  <div className="leaderboard-page">
    <div className="leaderboard-page__banner">
      <span className="leaderboard-page__banner-icon">📢</span>
      <div>
        <p className="leaderboard-page__banner-title">이번 주 단지 봄꽃 사진 이벤트!</p>
        <p className="leaderboard-page__banner-desc">단지 내 봄꽃 사진을 찍어 공유해보세요 🌸</p>
      </div>
    </div>

    <h2 className="leaderboard-page__title">🏆 주간 랭킹</h2>

    <div className="leaderboard-page__list">
      {MOCK_ENTRIES.map((entry) => (
        <div
          key={entry.rank}
          className={`leaderboard-entry ${entry.isMe ? 'leaderboard-entry--me' : ''} ${entry.rank <= 3 ? `leaderboard-entry--top${entry.rank}` : ''}`}
        >
          <span className="leaderboard-entry__rank">
            {entry.rank <= 3 ? rankEmoji[entry.rank - 1] : entry.rank}
          </span>
          <div className="leaderboard-entry__info">
            <span className="leaderboard-entry__name">{entry.name}</span>
            <span className="leaderboard-entry__level">Lv.{entry.level}</span>
          </div>
          <span className="leaderboard-entry__exp">⚡ {entry.weeklyExp}</span>
        </div>
      ))}
    </div>
  </div>
);
