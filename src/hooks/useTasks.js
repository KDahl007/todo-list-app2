import { useContext } from 'react';
import { TaskContext } from '../contexts/TaskContext';

/**
 * Custom hook to access task context
 * @returns {import('../types/task').TaskContextValue}
 */
export function useTasks() {
  const context = useContext(TaskContext);

  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider');
  }

  return context;
}
