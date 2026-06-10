import { Button } from '../ui/Button';
import { Icon } from '../ui/Icon';

export interface VictoryActionsProps {
  onPlayAgain: () => void;
  onHighScores: () => void;
  onShare: () => void;
}

export function VictoryActions({ onPlayAgain, onHighScores, onShare }: VictoryActionsProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col md:flex-row gap-4 justify-center">
        <Button variant="primary" size="xl" iconName="replay" onClick={onPlayAgain}>
          Jugar de Nuevo
        </Button>
        <Button variant="outline" size="xl" iconName="leaderboard" onClick={onHighScores}>
          Puntajes Altos
        </Button>
      </div>
      <button
        className="label-caps text-on-surface-variant flex items-center gap-2 mx-auto hover:text-primary transition-colors"
        onClick={onShare}
      >
        <Icon name="share" size={18} style={{ fontSize: '18px' }} />
        COMPARTIR RESULTADO
      </button>
    </div>
  );
}
