'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { noteKey } from '@/utils/dateHelpers';

interface NotesPanelProps {
  startDate: string | null;
  endDate: string | null;
}

const LINES_COUNT = 6;

const NotesPanel: React.FC<NotesPanelProps> = ({ startDate, endDate }) => {
  const [note, setNote] = useState('');
  const [saved, setSaved] = useState(false);

  const key =
    startDate && endDate ? noteKey(startDate, endDate) : null;

  /* Load note when the key (selected range) changes */
  useEffect(() => {
    if (key) {
      const stored = localStorage.getItem(key);
      setNote(stored ?? '');
      setSaved(false);
    } else {
      setNote('');
      setSaved(false);
    }
  }, [key]);

  /* Auto-save with debounce */
  useEffect(() => {
    if (!key) return;
    const timer = setTimeout(() => {
      localStorage.setItem(key, note);
      setSaved(true);
      const hide = setTimeout(() => setSaved(false), 1500);
      return () => clearTimeout(hide);
    }, 500);
    return () => clearTimeout(timer);
  }, [note, key]);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setNote(e.target.value);
      setSaved(false);
    },
    [],
  );

  return (
    <div className="flex flex-col h-full">
      {/* Title */}
      <h3 className="text-sm font-semibold tracking-wide text-gray-700 uppercase mb-3">
        Notes
      </h3>

      {/* Note area */}
      <div className="relative flex-1">
        {key ? (
          <>
            <textarea
              value={note}
              onChange={handleChange}
              placeholder="Write your notes here…"
              className="
                w-full h-full min-h-[160px] resize-none
                bg-transparent text-sm text-gray-700
                leading-[28px] py-0 px-1
                border-none outline-none
                placeholder:text-gray-300
                focus:ring-0
              "
              style={{
                backgroundImage:
                  'repeating-linear-gradient(transparent, transparent 27px, #e5e7eb 27px, #e5e7eb 28px)',
                backgroundAttachment: 'local',
              }}
              aria-label="Notes for selected date range"
            />
            {/* Save indicator */}
            <span
              className={`
                absolute top-0 right-0 text-[10px] text-green-500
                transition-opacity duration-300
                ${saved ? 'opacity-100' : 'opacity-0'}
              `}
            >
              ✓ saved
            </span>
          </>
        ) : (
          /* Blank ruled lines when nothing is selected */
          <div className="flex flex-col justify-start">
            {Array.from({ length: LINES_COUNT }).map((_, i) => (
              <div
                key={i}
                className="h-7 border-b border-gray-200"
              />
            ))}
            <p className="mt-3 text-[10px] text-gray-300 text-center">
              Select a date range to add notes
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default React.memo(NotesPanel);
