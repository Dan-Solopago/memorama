import { StatCard } from './StatCard';

export interface StatsGridProps {
  timeValue: string;
  movesValue: string | number;
}

export function StatsGrid({ timeValue, movesValue }: StatsGridProps) {
  return (
    <div className="grid grid-cols-2 gap-4">
      <StatCard icon="timer" label="TIEMPO" value={timeValue} />
      <StatCard icon="touch_app" label="MOVIMIENTOS" value={movesValue} />
    </div>
  );
}
