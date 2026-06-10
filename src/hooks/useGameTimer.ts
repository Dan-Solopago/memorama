'use client';

import { useGame } from '../contexts/GameContext';
import { formatTime } from '../lib/game/utils';
import { TIME_LIMIT_SECONDS } from '../lib/game/constants';

export function useGameTimer() {
  const { state } = useGame();
  const timeLeft = Math.max(0, TIME_LIMIT_SECONDS - state.elapsed);
  return {
    elapsed: state.elapsed,
    timeLeft,
    formattedElapsed: formatTime(state.elapsed),
    formattedTimeLeft: formatTime(timeLeft),
    isRunning: state.status === 'playing',
  };
}
