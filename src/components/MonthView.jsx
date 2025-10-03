import React, { useState } from 'react';
import { format, addMonths, subMonths } from 'date-fns';
import { useTasks } from '../hooks/useTasks';
import { useCalendarDays } from '../hooks/useCalendarDays';
import { MonthGrid } from './MonthGrid';
import './MonthView.css';

export function MonthView({ onTaskClick }) {
  const { tasks } = useTasks();
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const monthDays = useCalendarDays(currentMonth, 'month', tasks);

  const goToPreviousMonth = () => {
    setCurrentMonth(prev => subMonths(prev, 1));
  };

  const goToNextMonth = () => {
    setCurrentMonth(prev => addMonths(prev, 1));
  };

  const goToToday = () => {
    setCurrentMonth(new Date());
  };

  return (
    <div className="month-view">
      <div className="calendar-header">
        <h2 className="calendar-title">
          {format(currentMonth, 'MMMM yyyy')}
        </h2>
        <div className="calendar-controls">
          <button onClick={goToPreviousMonth} className="nav-btn">
            ← Previous
          </button>
          <button onClick={goToToday} className="today-btn">
            Today
          </button>
          <button onClick={goToNextMonth} className="nav-btn">
            Next →
          </button>
        </div>
      </div>

      <MonthGrid monthDays={monthDays} onTaskClick={onTaskClick} />
    </div>
  );
}
