import React, { useState } from 'react';
import { format } from 'date-fns';
import { useTasks } from '../hooks/useTasks';
import { PRIORITY_COLORS } from '../types/task';
import './TaskDetailModal.css';

/**
 * @param {import('../types/component-props').TaskDetailModalProps} props
 */
export function TaskDetailModal({ taskId, isOpen, onClose, onEdit }) {
  const { tasks, deleteTask } = useTasks();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  if (!isOpen || !taskId) return null;

  const task = tasks.find(t => t.id === taskId);

  if (!task) {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <h2>Task Not Found</h2>
            <button className="modal-close" onClick={onClose}>
              &times;
            </button>
          </div>
          <div className="modal-body">
            <p>The task you're looking for could not be found.</p>
          </div>
        </div>
      </div>
    );
  }

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await deleteTask(task.id);
      onClose();
    } catch (error) {
      console.error('Failed to delete task:', error);
      alert('Failed to delete task. Please try again.');
    } finally {
      setIsDeleting(false);
      setShowDeleteConfirm(false);
    }
  };

  const handleEdit = () => {
    onEdit(task);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content task-detail-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Task Details</h2>
          <button className="modal-close" onClick={onClose}>
            &times;
          </button>
        </div>

        <div className="modal-body">
          <div className="detail-section">
            <div className="detail-header">
              <h3 className={`detail-title ${task.completed ? 'completed' : ''}`}>
                {task.title}
              </h3>
              <span
                className="detail-priority"
                style={{ backgroundColor: PRIORITY_COLORS[task.priority] }}
              >
                {task.priority}
              </span>
            </div>
          </div>

          {task.description && (
            <div className="detail-section">
              <label className="detail-label">Description</label>
              <p className="detail-text">{task.description}</p>
            </div>
          )}

          <div className="detail-section">
            <label className="detail-label">Due Date</label>
            <p className="detail-text">{format(new Date(task.dueDate), 'MMMM dd, yyyy')}</p>
          </div>

          <div className="detail-section">
            <label className="detail-label">Status</label>
            <p className="detail-text">
              {task.completed ? '✓ Completed' : '○ Incomplete'}
            </p>
          </div>

          <div className="detail-section detail-timestamps">
            <div>
              <label className="detail-label">Created</label>
              <p className="detail-text-small">
                {format(new Date(task.createdAt), 'MMM dd, yyyy h:mm a')}
              </p>
            </div>
            <div>
              <label className="detail-label">Last Updated</label>
              <p className="detail-text-small">
                {format(new Date(task.updatedAt), 'MMM dd, yyyy h:mm a')}
              </p>
            </div>
          </div>
        </div>

        {!showDeleteConfirm ? (
          <div className="modal-footer">
            <button onClick={() => setShowDeleteConfirm(true)} className="btn-delete">
              Delete
            </button>
            <button onClick={handleEdit} className="btn-edit">
              Edit
            </button>
          </div>
        ) : (
          <div className="modal-footer delete-confirm">
            <p className="delete-confirm-text">Are you sure you want to delete this task?</p>
            <div className="delete-confirm-buttons">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="btn-cancel"
                disabled={isDeleting}
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="btn-delete-confirm"
                disabled={isDeleting}
              >
                {isDeleting ? 'Deleting...' : 'Yes, Delete'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
