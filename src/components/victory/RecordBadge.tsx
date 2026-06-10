import { Icon } from '../ui/Icon';

export function RecordBadge() {
  return (
    <div className="inline-flex items-center gap-2 bg-tertiary-container text-on-tertiary-container px-4 py-1.5 rounded-full mb-8 animate-pulse shadow-md">
      <Icon name="stars" fill size={18} style={{ fontSize: '18px' }} />
      <span className="label-caps">NUEVO RÉCORD</span>
    </div>
  );
}
