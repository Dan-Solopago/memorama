'use client';

import { AppShell } from "../../components/layout/AppShell";
import { TopAppBar } from "../../components/layout/TopAppBar";
import { GameBoard } from "../../components/game/GameBoard";
import { GameSidebar } from "../../components/game/GameSidebar";
import { StatPill } from "../../components/game/StatPill";
import { Button } from "../../components/ui/Button";
import { Icon } from "../../components/ui/Icon";
import { useGame } from "../../contexts/GameContext";
import { useGameTimer } from "../../hooks/useGameTimer";
import { useHighScores } from "../../hooks/useHighScores";
import { useGameInit } from "../../hooks/useGameInit";
import { useGameNavigation } from "../../hooks/useGameNavigation";
import { PRO_TIPS } from "../../lib/game/constants";
import { createCards } from "../../lib/game/utils";

export default function GamePage() {
  const { state, dispatch } = useGame();
  const { formattedElapsed } = useGameTimer();
  const { scores } = useHighScores();

  useGameInit();
  useGameNavigation();

  const tip = PRO_TIPS[state.moves % PRO_TIPS.length];

  function handleNewGame() {
    dispatch({ type: 'INIT_GAME', cards: createCards() });
  }

  const rightSlot = (
    <div className="flex items-center gap-2 md:gap-3">
      <div className="hidden md:flex gap-2">
        <StatPill iconName="timer" value={formattedElapsed} colorClass="text-primary" />
        <StatPill iconName="speed" value={`${state.moves} Moves`} colorClass="text-secondary" />
      </div>
      <button aria-label="Settings" className="p-2 rounded-full text-on-surface-variant hover:bg-surface-container-high transition-colors">
        <Icon name="settings" size={24} />
      </button>
      <button aria-label="Help" className="p-2 rounded-full text-on-surface-variant hover:bg-surface-container-high transition-colors">
        <Icon name="help" size={24} />
      </button>
      <Button variant="primary" size="md" onClick={handleNewGame}>
        Restart
      </Button>
    </div>
  );

  return (
    <AppShell header={<TopAppBar rightSlot={rightSlot} />}>
      <div className="max-w-[1200px] mx-auto w-full px-container-padding py-section-margin flex flex-col lg:flex-row gap-card-gap-desktop">
        <GameBoard
          cards={state.cards}
          onCardClick={id => dispatch({ type: 'FLIP_CARD', id })}
        />
        <GameSidebar
          scores={scores}
          tip={tip}
          onNewGame={handleNewGame}
        />
      </div>
    </AppShell>
  );
}
