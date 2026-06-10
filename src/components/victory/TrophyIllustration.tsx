import { Icon } from '../ui/Icon';

export function TrophyIllustration() {
  return (
    <div className="mb-8 relative inline-block">
      <div className="absolute inset-0 bg-primary opacity-10 blur-3xl rounded-full" aria-hidden="true" />
      <div className="relative z-10 bounce-slow inline-flex items-center justify-center w-40 h-40 bg-primary-container rounded-2xl shadow-lg">
        <Icon name="emoji_events" fill size={64} className="text-on-primary-container" style={{ fontSize: '80px' }} />
      </div>
    </div>
  );
}
