import { StatsGrid } from '../shared/StatsGrid';
import { TrophyIllustration } from './TrophyIllustration';
import { RecordBadge } from './RecordBadge';
import { VictoryActions } from './VictoryActions';

export interface VictoryCardProps {
  time: string;
  moves: number;
  isNewRecord: boolean;
  onPlayAgain: () => void;
  onHighScores: () => void;
  onShare: () => void;
}

export function VictoryCard({ time, moves, isNewRecord, onPlayAgain, onHighScores, onShare }: VictoryCardProps) {
  return (
    <div className="bg-surface-container-lowest rounded-[2rem] shadow-xl p-8 md:p-12 text-center border border-surface-variant">
      <TrophyIllustration />
      <h1 className="display-lg text-primary mb-2">¡Felicidades!</h1>
      <p className="headline-md text-secondary mb-8">Has completado el desafío</p>
      {isNewRecord && <RecordBadge />}
      <div className="mb-10">
        <StatsGrid timeValue={time} movesValue={moves} />
      </div>
      <VictoryActions onPlayAgain={onPlayAgain} onHighScores={onHighScores} onShare={onShare} />
    </div>
  );
}
