import { Icon } from '../ui/Icon';

export interface StatCardProps {
  icon: string;
  label: string;
  value: string | number;
  iconFill?: boolean;
}

export function StatCard({ icon, label, value, iconFill = false }: StatCardProps) {
  return (
    <div className="bg-surface-container rounded-xl p-6 border border-outline-variant/30 hover:border-primary transition-colors">
      <dl>
        <Icon name={icon} fill={iconFill} size={32} className="text-primary mb-2" style={{ fontSize: '32px' }} />
        <dt className="label-caps text-on-surface-variant mb-1">{label}</dt>
        <dd className="headline-md text-on-surface">{value}</dd>
      </dl>
    </div>
  );
}
