'use client';

import React, { useState, useCallback } from 'react';
import Image from 'next/image';
import CalendarGrid from './CalendarGrid';
import NotesPanel from './NotesPanel';
import { useCalendar } from '@/hooks/useCalendar';
import { useRangeSelection } from '@/hooks/useRangeSelection';
import { MONTH_NAMES } from '@/utils/dateHelpers';

const CalendarRoot: React.FC = () => {
  const { year, month, goNextMonth, goPrevMonth } = useCalendar();
  const range = useRangeSelection();
  const [direction, setDirection] = useState<'left' | 'right' | null>(null);

  const handleNext = useCallback(() => {
    setDirection('right');
    goNextMonth();
    setTimeout(() => setDirection(null), 400);
  }, [goNextMonth]);

  const handlePrev = useCallback(() => {
    setDirection('left');
    goPrevMonth();
    setTimeout(() => setDirection(null), 400);
  }, [goPrevMonth]);

  return (
    <div
      className="
        relative w-full max-w-md mx-auto
        bg-white rounded-2xl shadow-xl
        overflow-hidden
        transition-shadow duration-300
        hover:shadow-2xl
        font-sans
      "
      style={{
        /* subtle paper texture via inner shadow */
        boxShadow:
          '0 20px 60px -12px rgba(0,0,0,.18), inset 0 0 80px rgba(0,0,0,.02)',
      }}
    >
      {/* ══════ Hanging hole ══════ */}
      <div className="flex justify-center -mb-3 relative z-10 pt-2">
        <div className="w-6 h-6 rounded-full bg-gray-100 border-2 border-gray-300 shadow-inner" />
      </div>

      {/* ══════ HERO SECTION ══════ */}
      <div className="relative w-full aspect-[4/3] overflow-hidden">
        <Image
          src="/calendar-hero.png"
          alt="Calendar hero – scenic landscape"
          fill
          className="object-cover"
          priority
          sizes="(max-width: 480px) 100vw, 448px"
        />

        {/* ── Diagonal blue overlay (bottom-right) ── */}
        <div
          className="
            absolute bottom-0 right-0
            flex flex-col items-end justify-end
            px-5 pb-4 pt-8
            text-white
          "
          style={{
            clipPath: 'polygon(100% 0%, 100% 100%, 0% 100%)',
            background: 'linear-gradient(135deg, rgba(59,130,246,0.85), rgba(37,99,235,0.95))',
            width: '55%',
            height: '50%',
          }}
        >
          <span className="text-xs tracking-widest opacity-90">{year}</span>
          <span className="text-2xl font-extrabold tracking-wider uppercase leading-none">
            {MONTH_NAMES[month]}
          </span>
        </div>
      </div>

      {/* ══════ DIAGONAL TRANSITION ══════ */}
      <div
        className="relative -mt-5 bg-white"
        style={{
          clipPath: 'polygon(0 20px, 100% 0, 100% 100%, 0 100%)',
        }}
      >
        <div className="pt-7 px-5 pb-6">
          {/* ══════ BOTTOM SECTION – SPLIT LAYOUT ══════ */}
          <div className="flex flex-col md:flex-row gap-5">
            {/* Left – Notes */}
            <div className="order-2 md:order-1 md:w-2/5">
              <NotesPanel
                startDate={range.startDate}
                endDate={range.endDate}
              />
            </div>

            {/* Right – Calendar Grid */}
            <div className="order-1 md:order-2 md:w-3/5">
              <CalendarGrid
                year={year}
                month={month}
                startDate={range.startDate}
                endDate={range.endDate}
                hoverDate={range.hoverDate}
                phase={range.phase}
                onDayClick={range.onDayClick}
                onDayHover={range.onDayHover}
                onDayHoverLeave={range.onDayHoverLeave}
                goNextMonth={handleNext}
                goPrevMonth={handlePrev}
                direction={direction}
              />
            </div>
          </div>

          {/* ── Holiday legend / footer ── */}
          <div className="mt-4 pt-3 border-t border-gray-100 flex items-center gap-3 text-[10px] text-gray-400">
            <span className="flex items-center gap-1">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-400" />
              Holiday
            </span>
            <span className="flex items-center gap-1">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-blue-500" />
              Selected
            </span>
            <span className="flex items-center gap-1">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-blue-200" />
              In Range
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarRoot;
