'use client';

import { CardBack } from './CardBack';
import { CardFront } from './CardFront';

export interface MemoryCardProps {
  id: string;
  symbol: string;
  isFlipped: boolean;
  isMatched: boolean;
  onClick: (id: string) => void;
}

export function MemoryCard({ id, symbol, isFlipped, isMatched, onClick }: MemoryCardProps) {
  return (
    <div
      className="perspective-1000 cursor-pointer h-full w-full"
      role="button"
      tabIndex={0}
      aria-label={isMatched ? 'Matched card' : 'Memory card'}
      onClick={() => onClick(id)}
      onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') onClick(id); }}
    >
      <div className={`relative w-full h-full preserve-3d transition-all duration-500 ${isFlipped ? 'rotate-y-180' : ''}`}>
        <CardBack />
        <CardFront symbol={symbol} isMatched={isMatched} />
      </div>
    </div>
  );
}
