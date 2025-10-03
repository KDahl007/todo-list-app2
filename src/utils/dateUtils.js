import {
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  addDays,
  subDays,
  format,
  isSameDay,
  isSameMonth
} from 'date-fns';

/**
 * Get an array of 7 days for a given week
 * @param {Date} date - Any date within the desired week
 * @returns {Date[]} Array of 7 dates (Sunday to Saturday)
 */
export function getWeekDays(date) {
  const start = startOfWeek(date, { weekStartsOn: 0 }); // 0 = Sunday
  const end = endOfWeek(date, { weekStartsOn: 0 });

  return eachDayOfInterval({ start, end });
}

/**
 * Get an array of days for a month calendar grid (including padding days from prev/next month)
 * @param {Date} date - Any date within the desired month
 * @returns {Date[]} Array of dates for calendar grid (usually 35 or 42 days)
 */
export function getMonthDays(date) {
  const monthStart = startOfMonth(date);
  const monthEnd = endOfMonth(date);

  // Get the start of the week containing the first day of the month
  const gridStart = startOfWeek(monthStart, { weekStartsOn: 0 });

  // Get the end of the week containing the last day of the month
  const gridEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });

  return eachDayOfInterval({ start: gridStart, end: gridEnd });
}

/**
 * Format a date for display
 * @param {Date} date
 * @param {string} formatString - Format string (e.g., 'MMM dd, yyyy')
 * @returns {string}
 */
export function formatDate(date, formatString = 'MMM dd, yyyy') {
  return format(date, formatString);
}

/**
 * Check if a task's due date matches a specific date
 * @param {string} taskDueDate - ISO date string (YYYY-MM-DD)
 * @param {Date} targetDate - Date to compare against
 * @returns {boolean}
 */
export function isTaskDueOnDate(taskDueDate, targetDate) {
  return isSameDay(new Date(taskDueDate), targetDate);
}

/**
 * Check if a date belongs to the current month
 * @param {Date} date
 * @param {Date} currentMonth
 * @returns {boolean}
 */
export function isDateInCurrentMonth(date, currentMonth) {
  return isSameMonth(date, currentMonth);
}

/**
 * Get the week number of the year
 * @param {Date} date
 * @returns {number}
 */
export function getWeekNumber(date) {
  const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
  const pastDaysOfYear = (date - firstDayOfYear) / 86400000;
  return Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7);
}
