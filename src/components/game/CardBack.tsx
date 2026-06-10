export interface CardBackProps {
  className?: string;
}

export function CardBack({ className = '' }: CardBackProps) {
  return (
    <div
      className={`absolute inset-0 backface-hidden pattern-bg rounded-xl shadow-md ${className}`}
      aria-hidden="true"
    />
  );
}
