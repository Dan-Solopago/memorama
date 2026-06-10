import { StatsGrid } from '../shared/StatsGrid';
import { FailureIcon } from './FailureIcon';
import { GameOverActions } from './GameOverActions';
import { ProTip } from './ProTip';

export interface GameOverCardProps {
  time: string;
  moves: number;
  tip: string;
  onTryAgain: () => void;
  onGoHome: () => void;
}

export function GameOverCard({ time, moves, tip, onTryAgain, onGoHome }: GameOverCardProps) {
  return (
    <div className="relative z-10 w-full max-w-lg glass-panel p-8 md:p-12 rounded-[2rem] shadow-2xl border border-white/50 text-center flex flex-col items-center">
      <FailureIcon />
      <h1 className="display-lg text-error mb-2">¡Tiempo Agotado!</h1>
      <p className="body-lg text-on-surface-variant mb-8 max-w-sm">
        ¡Estuviste muy cerca! La mente necesita un breve descanso antes de volver a brillar.
      </p>
      <div className="w-full mb-8">
        <StatsGrid timeValue={time} movesValue={moves} />
      </div>
      <GameOverActions onTryAgain={onTryAgain} onGoHome={onGoHome} />
      <ProTip text={tip} />
    </div>
  );
}
