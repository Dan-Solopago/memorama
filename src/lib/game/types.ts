export type CardStatus = 'hidden' | 'flipped' | 'matched';

export interface CardState {
  id: string;
  symbol: string;
  pairId: string;
  status: CardStatus;
}

export type GameStatus = 'idle' | 'playing' | 'won' | 'lost';

export interface HighScore {
  name: string;
  time: number;
  moves: number;
}

export interface GameState {
  cards: CardState[];
  status: GameStatus;
  moves: number;
  elapsed: number;
  flippedIds: string[];
  matchedPairs: number;
}
