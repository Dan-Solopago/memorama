'use client';

import { useState, useEffect } from 'react';
import { HighScore } from '../lib/game/types';
import { DEFAULT_HIGH_SCORES } from '../lib/game/constants';
import { formatTime } from '../lib/game/utils';

const STORAGE_KEY = 'memorama-high-scores';

export function useHighScores() {
  const [scores, setScores] = useState<HighScore[]>(DEFAULT_HIGH_SCORES);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setScores(JSON.parse(stored));
    } catch {
      // localStorage unavailable
    }
  }, []);

  function saveScore(score: HighScore): void {
    const updated = [...scores, score]
      .sort((a, b) => a.time - b.time || a.moves - b.moves)
      .slice(0, 5);
    setScores(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // localStorage unavailable
    }
  }

  function isNewRecord(time: number, moves: number): boolean {
    if (scores.length === 0) return true;
    const best = scores[0];
    return time < best.time || (time === best.time && moves < best.moves);
  }

  function formatScore(score: HighScore): string {
    return `${formatTime(score.time)} / ${score.moves}m`;
  }

  return { scores, saveScore, isNewRecord, formatScore };
}
