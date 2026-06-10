'use client';

import { CardState } from '../../lib/game/types';
import { MemoryCard } from './MemoryCard';

export interface GameBoardProps {
  cards: CardState[];
  onCardClick: (id: string) => void;
}

export function GameBoard({ cards, onCardClick }: GameBoardProps) {
  return (
    <section className="flex-grow flex flex-col items-center">
      <div className="grid grid-cols-4 gap-card-gap-mobile md:gap-card-gap-desktop w-full max-w-[680px] aspect-square">
        {cards.map(card => (
          <MemoryCard
            key={card.id}
            id={card.id}
            symbol={card.symbol}
            isFlipped={card.status === 'flipped' || card.status === 'matched'}
            isMatched={card.status === 'matched'}
            onClick={onCardClick}
          />
        ))}
      </div>
    </section>
  );
}
