import React, { useState } from 'react';
import { TaskProvider } from './contexts/TaskContext';
import { VIEW_TYPES } from './types/task';
import { AddTaskModal } from './components/AddTaskModal';
import { TodoListView } from './components/TodoListView';
import { WeekView } from './components/WeekView';
import { MonthView } from './components/MonthView';
import { TaskDetailModal } from './components/TaskDetailModal';
import { EditTaskModal } from './components/EditTaskModal';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState(VIEW_TYPES.LIST);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const openAddTaskModal = () => setIsAddModalOpen(true);
  const closeAddTaskModal = () => setIsAddModalOpen(false);

  const openTaskDetail = (taskId) => {
    setSelectedTaskId(taskId);
    setIsDetailModalOpen(true);
  };
  const closeTaskDetail = () => {
    setSelectedTaskId(null);
    setIsDetailModalOpen(false);
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setIsEditModalOpen(true);
    setIsDetailModalOpen(false); // Close detail modal when opening edit
  };
  const closeEditModal = () => {
    setEditingTask(null);
    setIsEditModalOpen(false);
  };

  const handleViewChange = (view) => {
    setCurrentView(view);
  };

  return (
    <TaskProvider>
      <div className="app">
        <div className="app-header">
          <h1>Todo Calendar</h1>
        </div>

        <div className="app-nav">
          <button
            className={currentView === VIEW_TYPES.LIST ? 'active' : ''}
            onClick={() => handleViewChange(VIEW_TYPES.LIST)}
          >
            To-Do List
          </button>
          <button
            className={currentView === VIEW_TYPES.WEEK ? 'active' : ''}
            onClick={() => handleViewChange(VIEW_TYPES.WEEK)}
          >
            Week View
          </button>
          <button
            className={currentView === VIEW_TYPES.MONTH ? 'active' : ''}
            onClick={() => handleViewChange(VIEW_TYPES.MONTH)}
          >
            Month View
          </button>
          <button className="add-task-btn" onClick={openAddTaskModal}>
            + Add Task
          </button>
        </div>

        <div className="app-content">
          {currentView === VIEW_TYPES.LIST && (
            <TodoListView onTaskClick={openTaskDetail} />
          )}
          {currentView === VIEW_TYPES.WEEK && (
            <WeekView onTaskClick={openTaskDetail} />
          )}
          {currentView === VIEW_TYPES.MONTH && (
            <MonthView onTaskClick={openTaskDetail} />
          )}
        </div>

        {/* Modals */}
        <AddTaskModal isOpen={isAddModalOpen} onClose={closeAddTaskModal} />
        <TaskDetailModal
          taskId={selectedTaskId}
          isOpen={isDetailModalOpen}
          onClose={closeTaskDetail}
          onEdit={openEditModal}
        />
        <EditTaskModal
          task={editingTask}
          isOpen={isEditModalOpen}
          onClose={closeEditModal}
        />
      </div>
    </TaskProvider>
  );
}

export default App;
