import { Icon } from '../ui/Icon';
import { MatchBadge } from './MatchBadge';

export interface CardFrontProps {
  symbol: string;
  isMatched: boolean;
}

export function CardFront({ symbol, isMatched }: CardFrontProps) {
  return (
    <div
      className={`absolute inset-0 backface-hidden rotate-y-180 bg-white rounded-xl shadow-md flex items-center justify-center border-4 border-secondary-container ${isMatched ? 'opacity-60' : ''}`}
    >
      <Icon name={symbol} fill size={48} className="text-tertiary" style={{ fontSize: '48px' }} />
      {isMatched && <MatchBadge />}
    </div>
  );
}
