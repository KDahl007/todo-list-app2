import React from 'react';
import { DayCell } from './DayCell';
import './MonthGrid.css';

const WEEKDAY_NAMES_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/**
 * @param {import('../types/component-props').MonthGridProps} props
 */
export function MonthGrid({ monthDays, onTaskClick }) {
  // Group days into weeks (rows of 7)
  const weeks = [];
  for (let i = 0; i < monthDays.length; i += 7) {
    weeks.push(monthDays.slice(i, i + 7));
  }

  return (
    <div className="month-grid">
      <div className="month-grid-header">
        {WEEKDAY_NAMES_SHORT.map((day, index) => (
          <div key={index} className="month-grid-day-name">
            {day}
          </div>
        ))}
      </div>

      <div className="month-grid-body">
        {weeks.map((week, weekIndex) => (
          <div key={weekIndex} className="month-grid-week">
            {week.map((day, dayIndex) => (
              <DayCell key={dayIndex} day={day} onTaskClick={onTaskClick} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
