import { CardState } from './types';
import { CARD_SYMBOLS, TOTAL_PAIRS } from './constants';

export function shuffle<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function createCards(): CardState[] {
  const symbols = CARD_SYMBOLS.slice(0, TOTAL_PAIRS);
  const pairs = symbols.flatMap((symbol, index) => [
    { id: `${index}-a`, symbol, pairId: String(index), status: 'hidden' as const },
    { id: `${index}-b`, symbol, pairId: String(index), status: 'hidden' as const },
  ]);
  return shuffle(pairs);
}

export function checkMatch(cards: CardState[], id1: string, id2: string): boolean {
  const card1 = cards.find(c => c.id === id1);
  const card2 = cards.find(c => c.id === id2);
  return !!(card1 && card2 && card1.pairId === card2.pairId);
}

export function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}
