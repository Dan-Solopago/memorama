'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AppShell } from '../../components/layout/AppShell';
import { TopAppBar } from '../../components/layout/TopAppBar';
import { VictoryCard } from '../../components/victory/VictoryCard';
import { ConfettiCanvas } from '../../components/victory/ConfettiCanvas';
import { Button } from '../../components/ui/Button';
import { useGame } from '../../contexts/GameContext';
import { useHighScores } from '../../hooks/useHighScores';
import { formatTime } from '../../lib/game/utils';
import { createCards } from '../../lib/game/utils';

export default function VictoryPage() {
  const { state, dispatch } = useGame();
  const { isNewRecord, saveScore } = useHighScores();
  const router = useRouter();

  useEffect(() => {
    if (state.status === 'won') {
      saveScore({ name: 'Player', time: state.elapsed, moves: state.moves });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (state.status !== 'won' && state.status !== 'idle') {
      router.replace('/');
    }
  }, [state.status, router]);

  const time = formatTime(state.elapsed);
  const newRecord = isNewRecord(state.elapsed, state.moves);

  function handlePlayAgain() {
    dispatch({ type: 'INIT_GAME', cards: createCards() });
    router.push('/game');
  }

  function handleHighScores() {
    router.push('/');
  }

  function handleShare() {
    if (typeof navigator !== 'undefined' && navigator.share) {
      navigator.share({
        title: 'Memorama Master',
        text: `¡Completé el desafío en ${time} con ${state.moves} movimientos!`,
      }).catch(() => null);
    }
  }

  const rightSlot = (
    <Button variant="primary" size="md" onClick={handlePlayAgain}>Restart</Button>
  );

  return (
    <AppShell header={<TopAppBar rightSlot={rightSlot} />}>
      <div className="flex-grow flex items-center justify-center relative overflow-hidden px-container-padding py-section-margin">
        <div className="absolute inset-0 success-bg-pattern pointer-events-none" aria-hidden="true" />
        <ConfettiCanvas />
        <div className="relative z-10 w-full max-w-[600px]">
          <VictoryCard
            time={time}
            moves={state.moves}
            isNewRecord={newRecord}
            onPlayAgain={handlePlayAgain}
            onHighScores={handleHighScores}
            onShare={handleShare}
          />
        </div>
      </div>
    </AppShell>
  );
}
