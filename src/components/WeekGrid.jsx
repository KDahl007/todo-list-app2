import React from 'react';
import { format } from 'date-fns';
import { DayCell } from './DayCell';
import './WeekGrid.css';

const WEEKDAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/**
 * @param {import('../types/component-props').WeekGridProps} props
 */
export function WeekGrid({ weekDays, onTaskClick }) {
  return (
    <div className="week-grid">
      <div className="week-grid-header">
        {weekDays.map((day, index) => (
          <div key={index} className="week-grid-day-name">
            <span className="day-name-full">{WEEKDAY_NAMES[index]}</span>
            <span className="day-name-short">{WEEKDAY_NAMES[index].slice(0, 3)}</span>
            <span className="day-date">{format(day.date, 'MMM d')}</span>
          </div>
        ))}
      </div>

      <div className="week-grid-body">
        {weekDays.map((day, index) => (
          <DayCell key={index} day={day} onTaskClick={onTaskClick} />
        ))}
      </div>
    </div>
  );
}
