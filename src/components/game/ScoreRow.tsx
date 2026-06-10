import { HighScore } from '../../lib/game/types';
import { formatTime } from '../../lib/game/utils';

export interface ScoreRowProps {
  rank: number;
  score: HighScore;
}

export function ScoreRow({ rank, score }: ScoreRowProps) {
  return (
    <li className="flex justify-between items-center bg-surface-bright p-3 rounded-lg border border-outline-variant/30">
      <div className="flex items-center gap-3">
        <span className="text-tertiary font-bold">{rank}.</span>
        <span className="font-bold body-md">{score.name}</span>
      </div>
      <span className="text-secondary font-bold body-md">{formatTime(score.time)} / {score.moves}m</span>
    </li>
  );
}
