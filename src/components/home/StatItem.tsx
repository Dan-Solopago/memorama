export interface StatItemProps {
  label: string;
  value: string;
}

export function StatItem({ label, value }: StatItemProps) {
  return (
    <div className="flex flex-col items-center">
      <span className="label-caps text-on-surface-variant uppercase tracking-widest">{label}</span>
      <span className="headline-md text-primary">{value}</span>
    </div>
  );
}
