export function Footer({ className = '' }: { className?: string }) {
  return (
    <footer className={`bg-surface-container-lowest border-t border-outline-variant ${className}`}>
      <div className="flex flex-col md:flex-row justify-between items-center w-full px-container-padding py-6 max-w-[1200px] mx-auto gap-4">
        <div className="flex flex-col items-center md:items-start">
          <span className="headline-md text-primary mb-1">Memorama Master</span>
          <p className="body-md text-on-surface-variant">© 2024 Memorama Master. Stay Sharp.</p>
        </div>
        <nav className="flex flex-wrap justify-center gap-6">
          <a href="#" className="body-md text-on-surface-variant hover:text-primary underline">Privacy Policy</a>
          <a href="#" className="body-md text-on-surface-variant hover:text-primary underline">Terms of Service</a>
          <a href="#" className="body-md text-on-surface-variant hover:text-primary underline">Contact Support</a>
        </nav>
      </div>
    </footer>
  );
}
