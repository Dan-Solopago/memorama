'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AppShell } from '../../components/layout/AppShell';
import { TopAppBar } from '../../components/layout/TopAppBar';
import { GameOverCard } from '../../components/game-over/GameOverCard';
import { FloatingCardsBackground } from '../../components/game-over/FloatingCardsBackground';
import { Button } from '../../components/ui/Button';
import { useGame } from '../../contexts/GameContext';
import { formatTime, createCards } from '../../lib/game/utils';
import { PRO_TIPS } from '../../lib/game/constants';

export default function GameOverPage() {
  const { state, dispatch } = useGame();
  const router = useRouter();

  useEffect(() => {
    if (state.status !== 'lost' && state.status !== 'idle') {
      router.replace('/');
    }
  }, [state.status, router]);

  const time = formatTime(state.elapsed);
  const tip = PRO_TIPS[state.moves % PRO_TIPS.length].replace(/"/g, '');

  function handleTryAgain() {
    dispatch({ type: 'INIT_GAME', cards: createCards() });
    router.push('/game');
  }

  function handleGoHome() {
    router.push('/');
  }

  const rightSlot = (
    <Button variant="primary" size="md" onClick={handleTryAgain}>Restart</Button>
  );

  return (
    <AppShell header={<TopAppBar rightSlot={rightSlot} />}>
      <div className="flex-grow relative flex items-center justify-center p-container-padding overflow-hidden">
        <FloatingCardsBackground />
        <GameOverCard
          time={time}
          moves={state.moves}
          tip={tip}
          onTryAgain={handleTryAgain}
          onGoHome={handleGoHome}
        />
      </div>
    </AppShell>
  );
}
