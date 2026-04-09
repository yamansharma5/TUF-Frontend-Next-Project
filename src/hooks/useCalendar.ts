'use client';

import { useState, useCallback } from 'react';

/**
 * Hook that manages the current month/year and provides navigation helpers.
 */
export function useCalendar(initialDate?: Date) {
  const now = initialDate ?? new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());

  const goNextMonth = useCallback(() => {
    setMonth((prev) => {
      if (prev === 11) {
        setYear((y) => y + 1);
        return 0;
      }
      return prev + 1;
    });
  }, []);

  const goPrevMonth = useCallback(() => {
    setMonth((prev) => {
      if (prev === 0) {
        setYear((y) => y - 1);
        return 11;
      }
      return prev - 1;
    });
  }, []);

  return { year, month, goNextMonth, goPrevMonth };
}
