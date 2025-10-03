import React from 'react';
import './FilterBar.css';

/**
 * @param {import('../types/component-props').FilterBarProps} props
 */
export function FilterBar({
  priorityFilter,
  showCompleted,
  onPriorityFilterChange,
  onShowCompletedChange
}) {
  return (
    <div className="filter-bar">
      <div className="filter-group">
        <label className="filter-label">Priority:</label>
        <div className="filter-buttons">
          <button
            className={`filter-btn ${priorityFilter === 'all' ? 'active' : ''}`}
            onClick={() => onPriorityFilterChange('all')}
          >
            All
          </button>
          <button
            className={`filter-btn ${priorityFilter === 'high' ? 'active' : ''}`}
            onClick={() => onPriorityFilterChange('high')}
          >
            High
          </button>
          <button
            className={`filter-btn ${priorityFilter === 'medium' ? 'active' : ''}`}
            onClick={() => onPriorityFilterChange('medium')}
          >
            Medium
          </button>
          <button
            className={`filter-btn ${priorityFilter === 'low' ? 'active' : ''}`}
            onClick={() => onPriorityFilterChange('low')}
          >
            Low
          </button>
        </div>
      </div>

      <div className="filter-group">
        <label className="filter-checkbox">
          <input
            type="checkbox"
            checked={showCompleted}
            onChange={(e) => onShowCompletedChange(e.target.checked)}
          />
          <span>Show completed tasks</span>
        </label>
      </div>
    </div>
  );
}
