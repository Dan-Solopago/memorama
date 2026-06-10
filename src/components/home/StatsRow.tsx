import { StatItem } from './StatItem';

export function StatsRow() {
  return (
    <div className="flex gap-8 mt-4">
      <StatItem label="Levels" value="12" />
      <div className="w-px h-12 bg-outline-variant" aria-hidden="true" />
      <StatItem label="Daily Goal" value="100%" />
      <div className="w-px h-12 bg-outline-variant" aria-hidden="true" />
      <StatItem label="Players" value="5k+" />
    </div>
  );
}
