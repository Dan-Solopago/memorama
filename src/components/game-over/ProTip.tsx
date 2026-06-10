import { Icon } from '../ui/Icon';

export interface ProTipProps {
  text: string;
}

export function ProTip({ text }: ProTipProps) {
  return (
    <div className="mt-8 flex items-start gap-3 text-left p-4 bg-tertiary-fixed/30 rounded-xl w-full">
      <Icon name="lightbulb" className="text-tertiary mt-0.5 shrink-0" />
      <p className="body-md text-on-tertiary-fixed-variant leading-tight">
        <strong>Pro Tip:</strong> {text}
      </p>
    </div>
  );
}
