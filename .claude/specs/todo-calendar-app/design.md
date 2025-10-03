# Design Document

## Overview
The todo calendar application is a React-based single-page application (SPA) that provides task management with integrated calendar visualizations. The application follows a component-based architecture with clear separation between presentation, business logic, and data persistence layers. The design emphasizes modularity to support future backend migration from JSON file storage to a database system.

### Technology Stack
- **Frontend Framework**: React 18+ with functional components and hooks
- **State Management**: React Context API for global state (tasks, filters, view state)
- **Styling**: CSS Modules or styled-components for component-scoped styles
- **Build Tool**: Vite for fast development and optimized production builds
- **Date Handling**: date-fns library for calendar calculations and date formatting
- **Storage**: Node.js fs module (or browser localStorage as fallback) for JSON file operations

## Architecture

### System Boundaries
The application consists of three primary layers:

```mermaid
graph TB
    subgraph "Presentation Layer"
        UI[React Components]
        NAV[Navigation]
        MODALS[Modals]
    end

    subgraph "Business Logic Layer"
        CTX[Context Providers]
        HOOKS[Custom Hooks]
        UTILS[Utility Functions]
    end

    subgraph "Data Layer"
        STORAGE[Storage Service]
        JSON[JSON File]
    end

    UI --> CTX
    NAV --> CTX
    MODALS --> CTX
    CTX --> HOOKS
    HOOKS --> UTILS
    HOOKS --> STORAGE
    STORAGE --> JSON
```

### Component Hierarchy

```mermaid
graph TD
    APP[App]
    APP --> PROVIDER[TaskProvider]
    PROVIDER --> LAYOUT[Layout]
    LAYOUT --> NAV[Navigation]
    LAYOUT --> ROUTER[View Router]
    ROUTER --> LIST[TodoListView]
    ROUTER --> WEEK[WeekView]
    ROUTER --> MONTH[MonthView]

    LIST --> TASKITEM[TaskItem]
    LIST --> FILTERS[FilterBar]
    LIST --> SEARCH[SearchBox]

    WEEK --> WEEKGRID[WeekGrid]
    WEEKGRID --> DAYCELL[DayCell]
    DAYCELL --> TASKITEM

    MONTH --> MONTHGRID[MonthGrid]
    MONTHGRID --> DAYCELL

    APP --> ADDMODAL[AddTaskModal]
    APP --> DETAILMODAL[TaskDetailModal]
    APP --> EDITMODAL[EditTaskModal]
```

## Components and Interfaces

### Core Components

#### 1. App Component
**Responsibility**: Root component that provides global state and routing
**Props**: None
**State**: Current route, modal visibility states
**Key Methods**:
- `openAddTaskModal()`: Shows task creation modal
- `openTaskDetail(taskId)`: Shows task detail modal
- `closeModals()`: Closes all modals

#### 2. TaskProvider (Context Provider)
**Responsibility**: Manages global task state and operations
**Provided Context**:
```typescript
interface TaskContextValue {
  tasks: Task[];
  addTask: (task: NewTask) => Promise<void>;
  updateTask: (id: string, updates: Partial<Task>) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  toggleComplete: (id: string) => Promise<void>;
  loading: boolean;
  error: string | null;
}
```

#### 3. Navigation Component
**Props**:
```typescript
interface NavigationProps {
  currentView: 'list' | 'week' | 'month';
  onViewChange: (view: string) => void;
}
```
**Renders**: Navigation bar with view switcher and "Add Task" button

#### 4. TodoListView Component
**Props**: None (consumes TaskContext)
**State**:
- `searchQuery: string`
- `priorityFilter: 'all' | 'low' | 'medium' | 'high'`
- `showCompleted: boolean`
**Features**: Search box, filter controls, task list with upcoming tasks

#### 5. WeekView Component
**Props**: None
**State**:
- `currentWeekStart: Date`
**Key Methods**:
- `goToPreviousWeek()`: Navigates to previous week
- `goToNextWeek()`: Navigates to next week
- `getCurrentWeekDays()`: Returns array of 7 dates for current week

#### 6. MonthView Component
**Props**: None
**State**:
- `currentMonth: Date`
**Key Methods**:
- `goToPreviousMonth()`: Navigates to previous month
- `goToNextMonth()`: Navigates to next month
- `getMonthDays()`: Returns array of dates for calendar grid (including padding days)

#### 7. TaskItem Component
**Props**:
```typescript
interface TaskItemProps {
  task: Task;
  onClick: () => void;
  compact?: boolean; // For calendar views
}
```
**Renders**: Task card with title, priority indicator, completion checkbox

#### 8. AddTaskModal Component
**Props**:
```typescript
interface AddTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
}
```
**State**: Form values (title, description, dueDate, priority)
**Validation**: Required fields (title, dueDate), date must be valid

#### 9. TaskDetailModal Component
**Props**:
```typescript
interface TaskDetailModalProps {
  taskId: string | null;
  isOpen: boolean;
  onClose: () => void;
}
```
**Actions**: Edit button (opens EditTaskModal), Delete button (with confirmation)

#### 10. EditTaskModal Component
**Props**:
```typescript
interface EditTaskModalProps {
  task: Task;
  isOpen: boolean;
  onClose: () => void;
}
```
**Behavior**: Similar to AddTaskModal but pre-populated with task data

## Data Models

### Task Model
```typescript
interface Task {
  id: string;                    // UUID v4
  title: string;                 // Required, max 200 chars
  description: string;           // Optional, max 1000 chars
  dueDate: string;              // ISO 8601 date string (YYYY-MM-DD)
  priority: 'low' | 'medium' | 'high';
  completed: boolean;
  createdAt: string;            // ISO 8601 timestamp
  updatedAt: string;            // ISO 8601 timestamp
}

interface NewTask {
  title: string;
  description?: string;
  dueDate: string;
  priority: 'low' | 'medium' | 'high';
}
```

### Storage Format (JSON)
```json
{
  "tasks": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "title": "Complete project proposal",
      "description": "Finalize Q4 proposal with budget details",
      "dueDate": "2025-10-15",
      "priority": "high",
      "completed": false,
      "createdAt": "2025-10-03T14:30:00.000Z",
      "updatedAt": "2025-10-03T14:30:00.000Z"
    }
  ],
  "version": "1.0"
}
```

## Service Layer

### StorageService
**File**: `src/services/storageService.js`
**Responsibility**: Abstract data persistence operations

```typescript
interface StorageService {
  loadTasks(): Promise<Task[]>;
  saveTasks(tasks: Task[]): Promise<void>;
  generateId(): string;
}
```

**Implementation Details**:
- For Node.js environment: Use `fs.promises` to read/write `data/tasks.json`
- For browser environment: Use localStorage with key `todo-calendar-tasks`
- Handle JSON parse errors gracefully
- Implement file locking mechanism for concurrent writes (future consideration)

### Custom Hooks

#### useTaskFilter
```typescript
function useTaskFilter(
  tasks: Task[],
  searchQuery: string,
  priorityFilter: string,
  showCompleted: boolean
): Task[]
```
**Purpose**: Filter tasks based on search and filter criteria

#### useCalendarDays
```typescript
function useCalendarDays(
  currentDate: Date,
  view: 'week' | 'month'
): CalendarDay[]

interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  tasks: Task[];
}
```
**Purpose**: Calculate calendar grid days and associated tasks

#### useTasks (from TaskContext)
```typescript
function useTasks(): TaskContextValue
```
**Purpose**: Access task state and operations

## Error Handling

### Error Categories and Strategies

#### 1. Storage Errors
- **File Not Found**: Create new empty tasks file with initial structure
- **Parse Error**: Log error, notify user, offer to reset data
- **Write Error**: Retry up to 3 times, show error notification to user

#### 2. Validation Errors
- **Missing Required Fields**: Display inline error messages on form
- **Invalid Date**: Show error message, prevent form submission
- **Invalid Priority**: Default to 'medium' if invalid value provided

#### 3. Network/Async Errors
- **Loading Timeout**: Show loading spinner for max 5 seconds, then error state
- **Concurrent Modifications**: Last write wins (acceptable for MVP, can add optimistic locking later)

### Error Display Strategy
```mermaid
stateDiagram-v2
    [*] --> Normal
    Normal --> Loading: User Action
    Loading --> Normal: Success
    Loading --> Error: Failure
    Error --> Normal: Retry Success
    Error --> Error: Retry Failure
    Error --> [*]: User Dismisses
```

**Error UI Components**:
- Toast notifications for transient errors (auto-dismiss after 5s)
- Inline form validation messages
- Error boundary component for catastrophic failures

## Testing Strategy

### Unit Testing
**Framework**: Vitest + React Testing Library

**Component Tests**:
- TaskItem: Rendering with different props, click handlers, completion toggle
- FilterBar: Filter state changes, search input
- Modals: Form validation, submission, cancellation
- Calendar components: Date calculation, navigation, task placement

**Utility Function Tests**:
- Date utilities: Week/month calculations, date formatting
- Filter logic: Search matching, priority filtering
- ID generation: Uniqueness

**Coverage Target**: 80% for business logic, 60% for UI components

### Integration Testing
**Focus Areas**:
- Task CRUD operations end-to-end
- Task state updates reflected in all views
- Modal open/close flows
- Navigation between views preserves task state

### Manual Testing Checklist
1. Responsive layout on mobile (320px), tablet (768px), desktop (1920px)
2. Calendar navigation across month/year boundaries
3. Task filtering combinations
4. Long task titles/descriptions display
5. Empty states (no tasks, no search results)
6. Past due date visual indicators

## Performance Considerations

### Optimization Strategies
1. **Memoization**: Use `React.memo` for TaskItem components to prevent unnecessary re-renders
2. **Lazy Loading**: Code-split calendar views using `React.lazy`
3. **Debouncing**: Debounce search input (300ms) to reduce filter calculations
4. **Virtual Scrolling**: If task list exceeds 100 items, implement virtualization
5. **Date Calculation Caching**: Memoize calendar day calculations for current view

### State Update Strategy
- Use reducer pattern in TaskContext for complex state updates
- Batch task updates to minimize storage writes
- Implement optimistic UI updates (update UI immediately, persist asynchronously)

## Future Extensibility

### Database Migration Path
**Current Architecture Support**:
- StorageService interface abstracts persistence layer
- Components depend on Context API, not direct storage access
- Task model matches typical database schema

**Migration Steps** (when ready):
1. Create new `DatabaseService` implementing StorageService interface
2. Add environment variable to switch between storage backends
3. Implement API client for server communication
4. Add authentication/authorization layer
5. Update TaskProvider to use new service

### Feature Extensions (Post-MVP)
- Task categories/tags
- Recurring tasks
- Task dependencies
- Collaboration (sharing tasks)
- Notifications/reminders
- Dark mode theme
- Export tasks (CSV, PDF)
- Mobile app (React Native)

## Visual Design Guidelines

### Color Scheme
- **Primary**: Blue (#3B82F6) - Navigation, buttons
- **Priority High**: Red (#EF4444)
- **Priority Medium**: Yellow (#F59E0B)
- **Priority Low**: Green (#10B981)
- **Completed**: Gray (#9CA3AF) - Faded appearance
- **Background**: White (#FFFFFF) / Light Gray (#F3F4F6)

### Typography
- **Headings**: Sans-serif, bold, 18-24px
- **Body**: Sans-serif, regular, 14-16px
- **Task Titles**: Sans-serif, medium, 16px
- **Metadata**: Sans-serif, regular, 12-14px, muted color

### Spacing
- Component padding: 16px
- Element margin: 8px
- Modal padding: 24px
- Grid gap (calendar): 8px

### Responsive Breakpoints
- Mobile: < 640px (single column layout)
- Tablet: 640px - 1024px (two column layout where applicable)
- Desktop: > 1024px (full calendar grid)

## Development Phases

### Phase 1: Project Setup and Core Infrastructure
- Initialize React + Vite project
- Set up folder structure
- Install dependencies (date-fns, UUID)
- Create StorageService with JSON file backend
- Set up TaskContext and Provider

### Phase 2: Basic Task Management
- Implement AddTaskModal with validation
- Create TodoListView with task list
- Implement TaskDetailModal
- Add edit and delete functionality
- Test CRUD operations

### Phase 3: Calendar Views
- Implement WeekView with navigation
- Implement MonthView with navigation
- Create DayCell component
- Test task placement on calendar dates

### Phase 4: Filtering and Search
- Add SearchBox component
- Implement FilterBar
- Create useTaskFilter hook
- Test filter combinations

### Phase 5: Polish and Optimization
- Add completion toggle
- Implement past-due indicators
- Add responsive styling
- Optimize performance
- Comprehensive testing
