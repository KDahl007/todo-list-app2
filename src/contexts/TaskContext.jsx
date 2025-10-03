import React, { createContext, useState, useEffect, useCallback } from 'react';
import storageService from '../services/storageService';

/**
 * @type {React.Context<import('../types/task').TaskContextValue>}
 */
export const TaskContext = createContext(null);

/**
 * TaskProvider - Manages global task state and operations
 */
export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load tasks on mount
  useEffect(() => {
    loadTasks();
  }, []);

  /**
   * Load tasks from storage
   */
  const loadTasks = async () => {
    try {
      setLoading(true);
      setError(null);
      const loadedTasks = await storageService.loadTasks();
      setTasks(loadedTasks);
    } catch (err) {
      setError(err.message || 'Failed to load tasks');
      console.error('Error loading tasks:', err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Add a new task
   * @param {import('../types/task').NewTask} newTask
   */
  const addTask = useCallback(async (newTask) => {
    try {
      setError(null);

      const now = new Date().toISOString();
      const task = {
        id: storageService.generateId(),
        title: newTask.title,
        description: newTask.description || '',
        dueDate: newTask.dueDate,
        priority: newTask.priority,
        completed: false,
        createdAt: now,
        updatedAt: now
      };

      const updatedTasks = [...tasks, task];
      await storageService.saveTasks(updatedTasks);
      setTasks(updatedTasks);
    } catch (err) {
      setError(err.message || 'Failed to add task');
      console.error('Error adding task:', err);
      throw err;
    }
  }, [tasks]);

  /**
   * Update an existing task
   * @param {string} id
   * @param {Partial<import('../types/task').Task>} updates
   */
  const updateTask = useCallback(async (id, updates) => {
    try {
      setError(null);

      const updatedTasks = tasks.map(task =>
        task.id === id
          ? { ...task, ...updates, updatedAt: new Date().toISOString() }
          : task
      );

      await storageService.saveTasks(updatedTasks);
      setTasks(updatedTasks);
    } catch (err) {
      setError(err.message || 'Failed to update task');
      console.error('Error updating task:', err);
      throw err;
    }
  }, [tasks]);

  /**
   * Delete a task
   * @param {string} id
   */
  const deleteTask = useCallback(async (id) => {
    try {
      setError(null);

      const updatedTasks = tasks.filter(task => task.id !== id);
      await storageService.saveTasks(updatedTasks);
      setTasks(updatedTasks);
    } catch (err) {
      setError(err.message || 'Failed to delete task');
      console.error('Error deleting task:', err);
      throw err;
    }
  }, [tasks]);

  /**
   * Toggle task completion status
   * @param {string} id
   */
  const toggleComplete = useCallback(async (id) => {
    try {
      setError(null);

      const task = tasks.find(t => t.id === id);
      if (!task) {
        throw new Error('Task not found');
      }

      await updateTask(id, { completed: !task.completed });
    } catch (err) {
      setError(err.message || 'Failed to toggle task completion');
      console.error('Error toggling task completion:', err);
      throw err;
    }
  }, [tasks, updateTask]);

  const value = {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    toggleComplete,
    loading,
    error
  };

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
}
