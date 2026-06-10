'use client';

import { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { GameState } from '../lib/game/types';
import { gameReducer, GameAction, initialGameState } from '../lib/game/reducer';
import { TIME_LIMIT_SECONDS } from '../lib/game/constants';

interface GameContextValue {
  state: GameState;
  dispatch: (action: GameAction) => void;
}

const GameContext = createContext<GameContextValue | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, initialGameState);

  // Game timer
  useEffect(() => {
    if (state.status !== 'playing') return;
    const id = setInterval(() => dispatch({ type: 'TICK' }), 1000);
    return () => clearInterval(id);
  }, [state.status]);

  // Time limit enforcement
  useEffect(() => {
    if (state.status === 'playing' && state.elapsed >= TIME_LIMIT_SECONDS) {
      dispatch({ type: 'GAME_LOST' });
    }
  }, [state.elapsed, state.status]);

  // Flip-back unmatched pair after 1 second
  useEffect(() => {
    if (state.flippedIds.length !== 2) return;
    const [id1, id2] = state.flippedIds;
    const c1 = state.cards.find(c => c.id === id1);
    const c2 = state.cards.find(c => c.id === id2);
    if (c1?.status === 'flipped' && c2?.status === 'flipped') {
      const t = setTimeout(() => dispatch({ type: 'RESOLVE_FLIP' }), 1000);
      return () => clearTimeout(t);
    }
  }, [state.flippedIds, state.cards]);

  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame(): GameContextValue {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
}
