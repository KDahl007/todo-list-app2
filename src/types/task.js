/**
 * @typedef {Object} Task
 * @property {string} id - Unique identifier (UUID v4)
 * @property {string} title - Task title (max 200 chars)
 * @property {string} description - Task description (max 1000 chars, optional)
 * @property {string} dueDate - Due date in ISO 8601 format (YYYY-MM-DD)
 * @property {'low' | 'medium' | 'high'} priority - Task priority level
 * @property {boolean} completed - Whether the task is completed
 * @property {string} createdAt - Creation timestamp in ISO 8601 format
 * @property {string} updatedAt - Last update timestamp in ISO 8601 format
 */

/**
 * @typedef {Object} NewTask
 * @property {string} title - Task title
 * @property {string} [description] - Task description (optional)
 * @property {string} dueDate - Due date in ISO 8601 format (YYYY-MM-DD)
 * @property {'low' | 'medium' | 'high'} priority - Task priority level
 */

/**
 * @typedef {Object} TaskStorage
 * @property {Task[]} tasks - Array of tasks
 * @property {string} version - Storage format version
 */

/**
 * @typedef {Object} TaskContextValue
 * @property {Task[]} tasks - Array of all tasks
 * @property {(task: NewTask) => Promise<void>} addTask - Add a new task
 * @property {(id: string, updates: Partial<Task>) => Promise<void>} updateTask - Update an existing task
 * @property {(id: string) => Promise<void>} deleteTask - Delete a task
 * @property {(id: string) => Promise<void>} toggleComplete - Toggle task completion status
 * @property {boolean} loading - Whether tasks are loading
 * @property {string | null} error - Error message if any
 */

/**
 * @typedef {Object} CalendarDay
 * @property {Date} date - The date for this calendar day
 * @property {boolean} isCurrentMonth - Whether this day belongs to the current month (for month view)
 * @property {Task[]} tasks - Tasks due on this date
 */

export const PRIORITY_LEVELS = ['low', 'medium', 'high'];

export const PRIORITY_COLORS = {
  low: '#10B981',
  medium: '#F59E0B',
  high: '#EF4444'
};

export const VIEW_TYPES = {
  LIST: 'list',
  WEEK: 'week',
  MONTH: 'month'
};
