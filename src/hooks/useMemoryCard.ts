'use client';

import { CardState } from '../lib/game/types';
import { useGame } from '../contexts/GameContext';

export function useMemoryCard(card: CardState) {
  const { dispatch } = useGame();
  return {
    isFlipped: card.status === 'flipped' || card.status === 'matched',
    isMatched: card.status === 'matched',
    handleFlip: () => dispatch({ type: 'FLIP_CARD', id: card.id }),
  };
}
