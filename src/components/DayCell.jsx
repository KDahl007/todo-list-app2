import React from 'react';
import { format } from 'date-fns';
import { TaskItem } from './TaskItem';
import './DayCell.css';

/**
 * @param {import('../types/component-props').DayCellProps} props
 */
export function DayCell({ day, onTaskClick }) {
  const { date, isCurrentMonth, tasks } = day;

  return (
    <div className={`day-cell ${!isCurrentMonth ? 'other-month' : ''}`}>
      <div className="day-cell-header">
        <span className="day-number">{format(date, 'd')}</span>
        {tasks.length > 0 && (
          <span className="task-count-badge">{tasks.length}</span>
        )}
      </div>

      <div className="day-cell-tasks">
        {tasks.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            onClick={() => onTaskClick(task.id)}
            compact={true}
          />
        ))}
      </div>
    </div>
  );
}
