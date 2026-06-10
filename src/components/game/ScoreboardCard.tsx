import { Icon } from '../ui/Icon';
import { Card } from '../ui/Card';
import { HighScore } from '../../lib/game/types';
import { ScoreRow } from './ScoreRow';

export interface ScoreboardCardProps {
  scores: HighScore[];
}

export function ScoreboardCard({ scores }: ScoreboardCardProps) {
  return (
    <Card variant="container" className="p-6">
      <h2 className="headline-md text-primary mb-4 flex items-center gap-2">
        <Icon name="emoji_events" fill size={24} />
        High Scores
      </h2>
      <ol className="space-y-3">
        {scores.slice(0, 3).map((score, i) => (
          <ScoreRow key={i} rank={i + 1} score={score} />
        ))}
      </ol>
    </Card>
  );
}
