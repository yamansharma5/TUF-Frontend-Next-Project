'use client';

import React from 'react';
import DayCell from './DayCell';
import {
  getDaysInMonth,
  getFirstDayOfMonth,
  buildDateStr,
  formatDate,
  isDateInRange,
  DAY_NAMES,
  MONTH_NAMES,
} from '@/utils/dateHelpers';
import type { SelectionPhase } from '@/hooks/useRangeSelection';

interface CalendarGridProps {
  year: number;
  month: number;
  startDate: string | null;
  endDate: string | null;
  hoverDate: string | null;
  phase: SelectionPhase;
  onDayClick: (dateStr: string) => void;
  onDayHover: (dateStr: string) => void;
  onDayHoverLeave: () => void;
  goNextMonth: () => void;
  goPrevMonth: () => void;
  /** animation direction for the month-flip transition */
  direction: 'left' | 'right' | null;
}

const CalendarGrid: React.FC<CalendarGridProps> = ({
  year,
  month,
  startDate,
  endDate,
  hoverDate,
  phase,
  onDayClick,
  onDayHover,
  onDayHoverLeave,
  goNextMonth,
  goPrevMonth,
  direction,
}) => {
  const totalDays = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const todayStr = formatDate(new Date());

  /* -- build effective range for highlight -- */
  let effectiveStart = startDate;
  let effectiveEnd = endDate;

  if (phase === 'start' && startDate && hoverDate) {
    effectiveStart = startDate < hoverDate ? startDate : hoverDate;
    effectiveEnd = startDate < hoverDate ? hoverDate : startDate;
  }

  /* -- build cells -- */
  const blanks = Array.from({ length: firstDay }, (_, i) => (
    <div key={`blank-${i}`} />
  ));

  const days = Array.from({ length: totalDays }, (_, i) => {
    const day = i + 1;
    const dateStr = buildDateStr(year, month, day);
    const dow = new Date(year, month, day).getDay();
    const isSunday = dow === 0;
    const isToday = dateStr === todayStr;
    const isStart = dateStr === startDate;
    const isEnd = dateStr === endDate;
    const isInRange =
      phase === 'end' && isDateInRange(dateStr, startDate, endDate);
    const isPreview =
      phase === 'start' &&
      !!hoverDate &&
      isDateInRange(dateStr, effectiveStart!, effectiveEnd!);

    return (
      <DayCell
        key={dateStr}
        day={day}
        dateStr={dateStr}
        isSunday={isSunday}
        isToday={isToday}
        isStart={isStart}
        isEnd={isEnd}
        isInRange={isInRange}
        isPreview={isPreview}
        onDayClick={onDayClick}
        onDayHover={onDayHover}
        onDayHoverLeave={onDayHoverLeave}
      />
    );
  });

  /* Animation class */
  const animClass = direction
    ? direction === 'right'
      ? 'animate-slideInRight'
      : 'animate-slideInLeft'
    : '';

  return (
    <div className="flex flex-col w-full">
      {/* ── Navigation row ── */}
      <div className="flex items-center justify-between mb-3">
        <button
          type="button"
          onClick={goPrevMonth}
          className="p-1.5 rounded-full hover:bg-gray-100 transition-colors duration-200 text-gray-500 hover:text-gray-800"
          aria-label="Previous month"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <h3 className="text-sm font-semibold tracking-wide text-gray-700 uppercase">
          {MONTH_NAMES[month]} {year}
        </h3>

        <button
          type="button"
          onClick={goNextMonth}
          className="p-1.5 rounded-full hover:bg-gray-100 transition-colors duration-200 text-gray-500 hover:text-gray-800"
          aria-label="Next month"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* ── Day-name headers ── */}
      <div className="grid grid-cols-7 gap-0.5 mb-1">
        {DAY_NAMES.map((d) => (
          <div
            key={d}
            className={`text-center text-[10px] font-semibold uppercase tracking-wider ${
              d === 'Sun' ? 'text-blue-500' : 'text-gray-400'
            }`}
          >
            {d}
          </div>
        ))}
      </div>

      {/* ── Calendar cells ── */}
      <div className={`grid grid-cols-7 gap-0.5 ${animClass}`}>
        {blanks}
        {days}
      </div>

      {/* ── Selection hint ── */}
      <div className="mt-2 text-[10px] text-gray-400 text-center min-h-[14px]">
        {phase === 'idle' && 'Click a day to start selecting a range'}
        {phase === 'start' && 'Now click an end date'}
        {phase === 'end' &&
          startDate &&
          endDate &&
          `Selected: ${startDate} → ${endDate}`}
      </div>
    </div>
  );
};

export default React.memo(CalendarGrid);
