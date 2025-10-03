import React from 'react';
import { format, isPast, isToday } from 'date-fns';
import { useTasks } from '../hooks/useTasks';
import { PRIORITY_COLORS } from '../types/task';
import './TaskItem.css';

/**
 * @param {import('../types/component-props').TaskItemProps} props
 */
export function TaskItem({ task, onClick, compact = false }) {
  const { toggleComplete } = useTasks();

  const handleCheckboxChange = async (e) => {
    e.stopPropagation();
    try {
      await toggleComplete(task.id);
    } catch (error) {
      console.error('Failed to toggle task completion:', error);
    }
  };

  const isOverdue = isPast(new Date(task.dueDate)) && !isToday(new Date(task.dueDate)) && !task.completed;

  const formattedDate = format(new Date(task.dueDate), 'MMM dd, yyyy');

  return (
    <div
      className={`task-item ${compact ? 'compact' : ''} ${task.completed ? 'completed' : ''} ${isOverdue ? 'overdue' : ''}`}
      onClick={onClick}
    >
      <div className="task-item-checkbox" onClick={handleCheckboxChange}>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => {}}
          onClick={(e) => e.stopPropagation()}
        />
      </div>

      <div className="task-item-content">
        <div className="task-item-header">
          <h3 className="task-item-title">{task.title}</h3>
          <span
            className="task-item-priority"
            style={{ backgroundColor: PRIORITY_COLORS[task.priority] }}
          >
            {task.priority}
          </span>
        </div>

        {!compact && task.description && (
          <p className="task-item-description">{task.description}</p>
        )}

        <div className="task-item-footer">
          <span className={`task-item-date ${isOverdue ? 'overdue' : ''}`}>
            {isOverdue && '⚠ '}
            {formattedDate}
          </span>
        </div>
      </div>
    </div>
  );
}
