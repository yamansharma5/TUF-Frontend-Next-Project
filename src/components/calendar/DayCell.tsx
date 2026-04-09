'use client';

import React from 'react';
import { getHoliday } from '@/utils/dateHelpers';

interface DayCellProps {
  day: number;
  dateStr: string;
  isSunday: boolean;
  isToday: boolean;
  isStart: boolean;
  isEnd: boolean;
  isInRange: boolean;
  isPreview: boolean;
  onDayClick: (dateStr: string) => void;
  onDayHover: (dateStr: string) => void;
  onDayHoverLeave: () => void;
}

const DayCell: React.FC<DayCellProps> = ({
  day,
  dateStr,
  isSunday,
  isToday,
  isStart,
  isEnd,
  isInRange,
  isPreview,
  onDayClick,
  onDayHover,
  onDayHoverLeave,
}) => {
  const holiday = getHoliday(dateStr);

  /* ── colour logic ── */
  let bgClass = 'bg-transparent';
  let textClass = isSunday ? 'text-blue-500 font-semibold' : 'text-gray-800';
  let ringClass = '';

  if (isStart || isEnd) {
    bgClass = 'bg-blue-500';
    textClass = 'text-white font-bold';
    ringClass = 'ring-2 ring-blue-300 ring-offset-1';
  } else if (isInRange) {
    bgClass = 'bg-blue-100';
    textClass = isSunday ? 'text-blue-600 font-semibold' : 'text-blue-800';
  } else if (isPreview) {
    bgClass = 'bg-blue-50';
    textClass = isSunday ? 'text-blue-500 font-semibold' : 'text-blue-700';
  }

  if (isToday && !isStart && !isEnd) {
    ringClass = 'ring-2 ring-blue-400 ring-offset-1';
  }

  return (
    <button
      type="button"
      onClick={() => onDayClick(dateStr)}
      onMouseEnter={() => onDayHover(dateStr)}
      onMouseLeave={onDayHoverLeave}
      className={`
        relative flex flex-col items-center justify-center
        w-full aspect-square rounded-lg
        text-xs sm:text-sm leading-tight
        transition-all duration-200 ease-out
        cursor-pointer select-none
        hover:scale-110 hover:shadow-md
        active:scale-95
        ${bgClass} ${textClass} ${ringClass}
      `}
      title={holiday ? holiday.name : undefined}
      aria-label={`${dateStr}${holiday ? ` – ${holiday.name}` : ''}`}
    >
      <span>{day}</span>

      {/* Holiday dot */}
      {holiday && (
        <span
          className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-red-400"
          title={holiday.name}
        />
      )}
    </button>
  );
};

export default React.memo(DayCell);
