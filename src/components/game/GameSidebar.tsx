import { Button } from '../ui/Button';
import { HighScore } from '../../lib/game/types';
import { ScoreboardCard } from './ScoreboardCard';
import { ProTipCard } from './ProTipCard';

export interface GameSidebarProps {
  scores: HighScore[];
  tip: string;
  onNewGame: () => void;
}

export function GameSidebar({ scores, tip, onNewGame }: GameSidebarProps) {
  return (
    <aside className="w-full lg:w-[320px] flex flex-col gap-6">
      <ScoreboardCard scores={scores} />
      <ProTipCard tip={tip} />
      <Button variant="primary" size="lg" iconName="add_circle" className="w-full !rounded-xl" onClick={onNewGame}>
        New Game
      </Button>
    </aside>
  );
}
