import { ReactNode } from 'react';
import { TopAppBar } from './TopAppBar';
import { Footer } from './Footer';
import { Icon } from '../ui/Icon';

function DefaultRightSlot() {
  return (
    <div className="flex items-center gap-2">
      <button aria-label="Settings" className="p-2 rounded-full text-on-surface-variant hover:bg-surface-container-high transition-colors">
        <Icon name="settings" size={24} />
      </button>
      <button aria-label="Help" className="p-2 rounded-full text-on-surface-variant hover:bg-surface-container-high transition-colors">
        <Icon name="help" size={24} />
      </button>
    </div>
  );
}

export interface AppShellProps {
  header?: ReactNode;
  children: ReactNode;
}

export function AppShell({ header, children }: AppShellProps) {
  const defaultHeader = <TopAppBar rightSlot={<DefaultRightSlot />} />;
  return (
    <div className="min-h-screen flex flex-col">
      {header ?? defaultHeader}
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
}
