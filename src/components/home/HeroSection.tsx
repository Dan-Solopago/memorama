import { FloatingIcon } from './FloatingIcon';

export function HeroSection() {
  return (
    <div className="text-center max-w-2xl mx-auto z-10">
      <FloatingIcon />
      <h1 className="display-lg text-primary mb-4">Memorama Master</h1>
      <p className="body-lg text-on-surface-variant mb-12 max-w-md mx-auto">
        Train your brain with our minimalist, high-contrast memory matching game.
        Designed for clarity, focus, and pure cognitive joy.
      </p>
    </div>
  );
}
