'use client';

import { useState, useCallback } from 'react';

export type SelectionPhase = 'idle' | 'start' | 'end';

export interface RangeSelection {
  /** Currently selected start date (YYYY-MM-DD) */
  startDate: string | null;
  /** Currently selected end date (YYYY-MM-DD) */
  endDate: string | null;
  /** Currently hovered date for preview (YYYY-MM-DD) */
  hoverDate: string | null;
  /** Current phase of the click-cycle */
  phase: SelectionPhase;
  /** Handler when a day cell is clicked */
  onDayClick: (dateStr: string) => void;
  /** Handler when a day cell is hovered */
  onDayHover: (dateStr: string) => void;
  /** Handler when hover leaves */
  onDayHoverLeave: () => void;
  /** Reset the entire selection */
  resetSelection: () => void;
}

/**
 * Hook that manages the three-click range-selection cycle:
 *   1st click → set start
 *   2nd click → set end (swap if needed)
 *   3rd click → clear
 */
export function useRangeSelection(): RangeSelection {
  const [startDate, setStartDate] = useState<string | null>(null);
  const [endDate, setEndDate] = useState<string | null>(null);
  const [hoverDate, setHoverDate] = useState<string | null>(null);
  const [phase, setPhase] = useState<SelectionPhase>('idle');

  const resetSelection = useCallback(() => {
    setStartDate(null);
    setEndDate(null);
    setHoverDate(null);
    setPhase('idle');
  }, []);

  const onDayClick = useCallback(
    (dateStr: string) => {
      if (phase === 'idle') {
        // First click – set start
        setStartDate(dateStr);
        setEndDate(null);
        setPhase('start');
      } else if (phase === 'start') {
        // Second click – set end (swap if needed)
        let s = startDate!;
        let e = dateStr;
        if (e < s) {
          [s, e] = [e, s];
        }
        setStartDate(s);
        setEndDate(e);
        setPhase('end');
      } else {
        // Third click – reset
        resetSelection();
      }
    },
    [phase, startDate, resetSelection],
  );

  const onDayHover = useCallback(
    (dateStr: string) => {
      if (phase === 'start') {
        setHoverDate(dateStr);
      }
    },
    [phase],
  );

  const onDayHoverLeave = useCallback(() => {
    setHoverDate(null);
  }, []);

  return {
    startDate,
    endDate,
    hoverDate,
    phase,
    onDayClick,
    onDayHover,
    onDayHoverLeave,
    resetSelection,
  };
}
