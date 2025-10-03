import { useMemo } from 'react';

/**
 * Custom hook to filter tasks based on search and filter criteria
 * @param {import('../types/task').Task[]} tasks
 * @param {string} searchQuery
 * @param {'all' | 'low' | 'medium' | 'high'} priorityFilter
 * @param {boolean} showCompleted
 * @returns {import('../types/task').Task[]}
 */
export function useTaskFilter(tasks, searchQuery, priorityFilter, showCompleted) {
  return useMemo(() => {
    let filtered = [...tasks];

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(task =>
        task.title.toLowerCase().includes(query) ||
        task.description.toLowerCase().includes(query)
      );
    }

    // Filter by priority
    if (priorityFilter !== 'all') {
      filtered = filtered.filter(task => task.priority === priorityFilter);
    }

    // Filter by completion status
    if (!showCompleted) {
      filtered = filtered.filter(task => !task.completed);
    }

    return filtered;
  }, [tasks, searchQuery, priorityFilter, showCompleted]);
}
