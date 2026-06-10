import { Icon } from '../ui/Icon';

export function FailureIcon() {
  return (
    <div className="mb-8 relative">
      <div className="absolute inset-0 bg-error-container/30 blur-3xl rounded-full" aria-hidden="true" />
      <div className="relative w-32 h-32 flex items-center justify-center bg-white rounded-full shadow-inner border-4 border-error/20">
        <Icon name="timer_off" fill size={48} className="text-error" style={{ fontSize: '80px' }} />
      </div>
      <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-tertiary-fixed rounded-full flex items-center justify-center shadow-lg border-2 border-white">
        <Icon name="sentiment_dissatisfied" size={24} className="text-on-tertiary-fixed" />
      </div>
    </div>
  );
}
