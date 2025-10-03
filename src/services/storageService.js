import { v4 as uuidv4 } from 'uuid';

const STORAGE_KEY = 'todo-calendar-tasks';
const TASKS_FILE_PATH = './data/tasks.json';

/**
 * StorageService - Handles task persistence using localStorage
 * Provides an interface that can be extended for database storage in the future
 */
class StorageService {
  /**
   * Load tasks from localStorage
   * @returns {Promise<import('../types/task').Task[]>}
   */
  async loadTasks() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);

      if (!data) {
        // Initialize with empty structure
        const initialData = { tasks: [], version: '1.0' };
        await this.saveTasks([]);
        return [];
      }

      const parsed = JSON.parse(data);

      // Validate structure
      if (!parsed.tasks || !Array.isArray(parsed.tasks)) {
        console.error('Invalid storage format, resetting...');
        await this.saveTasks([]);
        return [];
      }

      return parsed.tasks;
    } catch (error) {
      console.error('Error loading tasks:', error);

      // If JSON parse fails, reset storage
      if (error instanceof SyntaxError) {
        console.warn('Corrupted data detected, resetting storage');
        await this.saveTasks([]);
        return [];
      }

      throw new Error('Failed to load tasks');
    }
  }

  /**
   * Save tasks to localStorage
   * @param {import('../types/task').Task[]} tasks
   * @returns {Promise<void>}
   */
  async saveTasks(tasks) {
    try {
      const data = {
        tasks,
        version: '1.0'
      };

      localStorage.setItem(STORAGE_KEY, JSON.stringify(data, null, 2));
    } catch (error) {
      console.error('Error saving tasks:', error);

      // Handle quota exceeded error
      if (error.name === 'QuotaExceededError') {
        throw new Error('Storage quota exceeded. Please delete some tasks.');
      }

      throw new Error('Failed to save tasks');
    }
  }

  /**
   * Generate a unique ID for a new task
   * @returns {string}
   */
  generateId() {
    return uuidv4();
  }

  /**
   * Clear all tasks (useful for testing/debugging)
   * @returns {Promise<void>}
   */
  async clearAll() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Error clearing storage:', error);
      throw new Error('Failed to clear storage');
    }
  }
}

export default new StorageService();
