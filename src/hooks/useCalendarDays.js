import { useMemo } from 'react';
import { getWeekDays, getMonthDays, isTaskDueOnDate, isDateInCurrentMonth } from '../utils/dateUtils';

/**
 * Custom hook to calculate calendar days and map tasks to dates
 * @param {Date} currentDate - The current date for the calendar view
 * @param {'week' | 'month'} view - Calendar view type
 * @param {import('../types/task').Task[]} tasks - Array of all tasks
 * @returns {import('../types/task').CalendarDay[]}
 */
export function useCalendarDays(currentDate, view, tasks) {
  return useMemo(() => {
    const dates = view === 'week' ? getWeekDays(currentDate) : getMonthDays(currentDate);

    return dates.map(date => {
      // Find all tasks due on this date
      const tasksForDate = tasks.filter(task =>
        isTaskDueOnDate(task.dueDate, date)
      );

      return {
        date,
        isCurrentMonth: isDateInCurrentMonth(date, currentDate),
        tasks: tasksForDate
      };
    });
  }, [currentDate, view, tasks]);
}
