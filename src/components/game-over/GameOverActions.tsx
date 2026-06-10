import { Button } from '../ui/Button';

export interface GameOverActionsProps {
  onTryAgain: () => void;
  onGoHome: () => void;
}

export function GameOverActions({ onTryAgain, onGoHome }: GameOverActionsProps) {
  return (
    <div className="flex flex-col gap-4 w-full">
      <Button variant="primary" size="lg" iconName="replay" className="w-full" onClick={onTryAgain}>
        Intentar de Nuevo
      </Button>
      <button
        className="body-lg w-full flex items-center justify-center gap-3 bg-white border-2 border-outline-variant text-on-surface-variant py-3.5 px-8 rounded-full hover:bg-surface-container-highest hover:text-on-surface transition-all duration-300 font-semibold"
        onClick={onGoHome}
      >
        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24" }}>home</span>
        Ir al Inicio
      </button>
    </div>
  );
}
