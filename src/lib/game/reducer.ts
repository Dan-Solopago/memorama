import { GameState, CardState, CardStatus } from './types';
import { checkMatch } from './utils';
import { TOTAL_PAIRS } from './constants';

export type GameAction =
  | { type: 'INIT_GAME'; cards: CardState[] }
  | { type: 'FLIP_CARD'; id: string }
  | { type: 'RESOLVE_FLIP' }
  | { type: 'TICK' }
  | { type: 'GAME_LOST' };

export const initialGameState: GameState = {
  cards: [],
  status: 'idle',
  moves: 0,
  elapsed: 0,
  flippedIds: [],
  matchedPairs: 0,
};

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'INIT_GAME':
      return {
        ...initialGameState,
        cards: action.cards,
        status: 'playing',
      };

    case 'FLIP_CARD': {
      const card = state.cards.find(c => c.id === action.id);
      if (
        !card ||
        card.status !== 'hidden' ||
        state.flippedIds.length >= 2 ||
        state.status !== 'playing'
      ) {
        return state;
      }

      const newFlippedIds = [...state.flippedIds, action.id];
      const updatedCards = state.cards.map(c =>
        c.id === action.id ? { ...c, status: 'flipped' as CardStatus } : c
      );

      if (newFlippedIds.length === 2) {
        const [id1, id2] = newFlippedIds;
        const isMatch = checkMatch(updatedCards, id1, id2);
        const newMoves = state.moves + 1;

        if (isMatch) {
          const matchedCards = updatedCards.map(c =>
            newFlippedIds.includes(c.id) ? { ...c, status: 'matched' as CardStatus } : c
          );
          const newMatchedPairs = state.matchedPairs + 1;
          return {
            ...state,
            cards: matchedCards,
            moves: newMoves,
            flippedIds: [],
            matchedPairs: newMatchedPairs,
            status: newMatchedPairs === TOTAL_PAIRS ? 'won' : state.status,
          };
        }

        return {
          ...state,
          cards: updatedCards,
          moves: newMoves,
          flippedIds: newFlippedIds,
        };
      }

      return { ...state, cards: updatedCards, flippedIds: newFlippedIds };
    }

    case 'RESOLVE_FLIP':
      return {
        ...state,
        cards: state.cards.map(c =>
          state.flippedIds.includes(c.id) && c.status === 'flipped'
            ? { ...c, status: 'hidden' as CardStatus }
            : c
        ),
        flippedIds: [],
      };

    case 'TICK':
      if (state.status !== 'playing') return state;
      return { ...state, elapsed: state.elapsed + 1 };

    case 'GAME_LOST':
      return { ...state, status: 'lost' };

    default:
      return state;
  }
}
