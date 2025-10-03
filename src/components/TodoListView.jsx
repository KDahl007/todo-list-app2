import React, { useState } from 'react';
import { useTasks } from '../hooks/useTasks';
import { TaskItem } from './TaskItem';
import { SearchBox } from './SearchBox';
import { FilterBar } from './FilterBar';
import { useTaskFilter } from '../hooks/useTaskFilter';
import { addDays, isAfter, isBefore, startOfDay } from 'date-fns';
import './TodoListView.css';

export function TodoListView({ onTaskClick }) {
  const { tasks, loading, error } = useTasks();
  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [showCompleted, setShowCompleted] = useState(true);

  // Filter tasks
  const filteredTasks = useTaskFilter(tasks, searchQuery, priorityFilter, showCompleted);

  // Get upcoming tasks (next 7 days by default for initial view)
  const upcomingTasks = filteredTasks.filter(task => {
    const taskDate = startOfDay(new Date(task.dueDate));
    const today = startOfDay(new Date());
    const sevenDaysFromNow = addDays(today, 7);

    return !isAfter(taskDate, sevenDaysFromNow);
  }).sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));

  if (loading) {
    return (
      <div className="todo-list-view">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading tasks...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="todo-list-view">
        <div className="error-state">
          <p className="error-icon">⚠️</p>
          <p className="error-message">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="todo-list-view">
      <div className="todo-list-header">
        <h2>My Tasks</h2>
        <p className="task-count">
          {upcomingTasks.length} {upcomingTasks.length === 1 ? 'task' : 'tasks'}
        </p>
      </div>

      <SearchBox value={searchQuery} onChange={setSearchQuery} />

      <FilterBar
        priorityFilter={priorityFilter}
        showCompleted={showCompleted}
        onPriorityFilterChange={setPriorityFilter}
        onShowCompletedChange={setShowCompleted}
      />

      <div className="task-list">
        {upcomingTasks.length === 0 ? (
          <div className="empty-state">
            <p className="empty-icon">📝</p>
            <p className="empty-message">
              {searchQuery || priorityFilter !== 'all' || !showCompleted
                ? 'No tasks match your filters'
                : 'No tasks yet. Click "Add Task" to get started!'}
            </p>
          </div>
        ) : (
          upcomingTasks.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              onClick={() => onTaskClick(task.id)}
            />
          ))
        )}
      </div>
    </div>
  );
}
