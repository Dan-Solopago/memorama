export function DecorativeBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden -z-10">
      <div className="absolute top-1/4 -left-12 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-12 w-80 h-80 bg-secondary/5 rounded-full blur-3xl" />
      <div className="hidden lg:grid grid-cols-4 gap-6 absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 opacity-[0.03] -z-20 rotate-12 scale-150">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="w-32 h-44 border-4 border-primary rounded-xl" />
        ))}
      </div>
    </div>
  );
}
