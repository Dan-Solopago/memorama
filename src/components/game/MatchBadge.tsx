import { Icon } from '../ui/Icon';

export function MatchBadge() {
  return (
    <div className="absolute top-2 right-2 bg-secondary text-on-secondary rounded-full p-0.5 leading-none shadow-sm">
      <Icon name="check" size={16} style={{ fontSize: '14px' }} />
    </div>
  );
}
