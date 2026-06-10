import { ReactNode } from 'react';
import { NavLinks } from './NavLinks';

export interface TopAppBarProps {
  rightSlot?: ReactNode;
}

export function TopAppBar({ rightSlot }: TopAppBarProps) {
  return (
    <header className="bg-surface shadow-md sticky top-0 z-50 w-full">
      <div className="flex justify-between items-center w-full px-card-gap-desktop max-w-[1200px] mx-auto py-unit">
        <span className="headline-md font-extrabold text-primary">Memorama Master</span>
        <nav className="hidden md:flex items-center gap-8">
          <NavLinks />
        </nav>
        <div className="flex items-center gap-2 md:gap-4">
          {rightSlot}
        </div>
      </div>
    </header>
  );
}
