/**
 * Component prop type definitions
 */

/**
 * @typedef {Object} NavigationProps
 * @property {'list' | 'week' | 'month'} currentView - Currently active view
 * @property {(view: 'list' | 'week' | 'month') => void} onViewChange - Callback when view changes
 */

/**
 * @typedef {Object} TaskItemProps
 * @property {import('./task').Task} task - The task to display
 * @property {() => void} onClick - Callback when task is clicked
 * @property {boolean} [compact] - Whether to render in compact mode (for calendar views)
 */

/**
 * @typedef {Object} AddTaskModalProps
 * @property {boolean} isOpen - Whether the modal is open
 * @property {() => void} onClose - Callback to close the modal
 */

/**
 * @typedef {Object} TaskDetailModalProps
 * @property {string | null} taskId - ID of the task to display
 * @property {boolean} isOpen - Whether the modal is open
 * @property {() => void} onClose - Callback to close the modal
 */

/**
 * @typedef {Object} EditTaskModalProps
 * @property {import('./task').Task} task - The task to edit
 * @property {boolean} isOpen - Whether the modal is open
 * @property {() => void} onClose - Callback to close the modal
 */

/**
 * @typedef {Object} DayCellProps
 * @property {import('./task').CalendarDay} day - Calendar day data
 * @property {(taskId: string) => void} onTaskClick - Callback when a task is clicked
 */

/**
 * @typedef {Object} WeekGridProps
 * @property {import('./task').CalendarDay[]} weekDays - Array of 7 days for the week
 * @property {(taskId: string) => void} onTaskClick - Callback when a task is clicked
 */

/**
 * @typedef {Object} MonthGridProps
 * @property {import('./task').CalendarDay[]} monthDays - Array of days for the month grid
 * @property {(taskId: string) => void} onTaskClick - Callback when a task is clicked
 */

/**
 * @typedef {Object} SearchBoxProps
 * @property {string} value - Current search query
 * @property {(value: string) => void} onChange - Callback when search changes
 */

/**
 * @typedef {Object} FilterBarProps
 * @property {'all' | 'low' | 'medium' | 'high'} priorityFilter - Current priority filter
 * @property {boolean} showCompleted - Whether to show completed tasks
 * @property {(filter: 'all' | 'low' | 'medium' | 'high') => void} onPriorityFilterChange - Callback when priority filter changes
 * @property {(show: boolean) => void} onShowCompletedChange - Callback when show completed toggle changes
 */

export {};
