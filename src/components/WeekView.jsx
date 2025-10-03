import React, { useState } from 'react';
import { format, addWeeks, subWeeks } from 'date-fns';
import { useTasks } from '../hooks/useTasks';
import { useCalendarDays } from '../hooks/useCalendarDays';
import { WeekGrid } from './WeekGrid';
import './WeekView.css';

export function WeekView({ onTaskClick }) {
  const { tasks } = useTasks();
  const [currentWeekStart, setCurrentWeekStart] = useState(new Date());

  const weekDays = useCalendarDays(currentWeekStart, 'week', tasks);

  const goToPreviousWeek = () => {
    setCurrentWeekStart(prev => subWeeks(prev, 1));
  };

  const goToNextWeek = () => {
    setCurrentWeekStart(prev => addWeeks(prev, 1));
  };

  const goToToday = () => {
    setCurrentWeekStart(new Date());
  };

  return (
    <div className="week-view">
      <div className="calendar-header">
        <h2 className="calendar-title">
          Week of {format(weekDays[0].date, 'MMM d')} - {format(weekDays[6].date, 'MMM d, yyyy')}
        </h2>
        <div className="calendar-controls">
          <button onClick={goToPreviousWeek} className="nav-btn">
            ← Previous
          </button>
          <button onClick={goToToday} className="today-btn">
            Today
          </button>
          <button onClick={goToNextWeek} className="nav-btn">
            Next →
          </button>
        </div>
      </div>

      <WeekGrid weekDays={weekDays} onTaskClick={onTaskClick} />
    </div>
  );
}
