'use client';

import { useEffect } from 'react';
import { useGame } from '../contexts/GameContext';
import { createCards } from '../lib/game/utils';

export function useGameInit() {
  const { state, dispatch } = useGame();

  useEffect(() => {
    if (state.status === 'idle') {
      dispatch({ type: 'INIT_GAME', cards: createCards() });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
