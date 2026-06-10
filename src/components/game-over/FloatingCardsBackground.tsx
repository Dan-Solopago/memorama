export function FloatingCardsBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 opacity-20 overflow-hidden">
      <div className="floating-card absolute top-10 left-[10%] w-32 h-44 bg-primary-container rounded-xl shadow-lg -rotate-12 border-4 border-white" />
      <div className="floating-card absolute top-1/4 right-[15%] w-32 h-44 bg-secondary-container rounded-xl shadow-lg rotate-45 border-4 border-white" />
      <div className="floating-card absolute bottom-20 left-[20%] w-32 h-44 bg-tertiary-container rounded-xl shadow-lg rotate-12 border-4 border-white" />
      <div className="floating-card absolute bottom-10 right-[10%] w-32 h-44 bg-primary rounded-xl shadow-lg -rotate-6 border-4 border-white" />
      <div className="floating-card absolute top-1/2 left-1/4 w-32 h-44 bg-surface-container-highest rounded-xl shadow-lg rotate-[160deg] border-4 border-white" />
    </div>
  );
}
