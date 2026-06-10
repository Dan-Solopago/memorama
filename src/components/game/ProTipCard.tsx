import { Icon } from '../ui/Icon';
import { Card } from '../ui/Card';

export interface ProTipCardProps {
  tip: string;
}

export function ProTipCard({ tip }: ProTipCardProps) {
  return (
    <Card variant="primary-container" className="p-6">
      <h3 className="font-bold text-primary mb-2 flex items-center gap-2">
        <Icon name="lightbulb" size={20} />
        Pro Tip
      </h3>
      <p className="text-on-surface-variant body-md italic">{tip}</p>
    </Card>
  );
}
