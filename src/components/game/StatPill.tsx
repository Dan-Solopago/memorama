import { Icon } from '../ui/Icon';

export interface StatPillProps {
  iconName: string;
  value: string;
  colorClass?: string;
}

export function StatPill({ iconName, value, colorClass = 'text-primary' }: StatPillProps) {
  return (
    <div className="flex items-center bg-surface-container px-4 py-2 rounded-full shadow-sm gap-2">
      <Icon name={iconName} fill size={20} className={colorClass} />
      <span className={`font-bold body-md ${colorClass}`}>{value}</span>
    </div>
  );
}
