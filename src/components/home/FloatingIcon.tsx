import { Icon } from '../ui/Icon';

export function FloatingIcon() {
  return (
    <div className="mb-6 inline-block p-6 bg-primary-container text-on-primary-container rounded-xl shadow-lg float-anim">
      <Icon name="psychology" fill size={64} style={{ fontSize: '64px' }} />
    </div>
  );
}
