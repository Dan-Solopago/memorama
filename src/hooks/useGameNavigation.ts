'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useGame } from '../contexts/GameContext';

export function useGameNavigation() {
  const { state } = useGame();
  const router = useRouter();

  useEffect(() => {
    if (state.status === 'won') router.push('/victory');
    else if (state.status === 'lost') router.push('/game-over');
  }, [state.status, router]);
}
