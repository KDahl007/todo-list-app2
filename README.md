# Todo Calendar App

A modern, responsive todo list application with integrated calendar views built with React and Vite.

## Features

- ✅ **Task Management**: Create, read, update, and delete tasks
- 📅 **Multiple Views**: List view, weekly calendar, and monthly calendar
- 🔍 **Search & Filter**: Search tasks by title/description and filter by priority or completion status
- 🎨 **Priority Levels**: Color-coded priority badges (High, Medium, Low)
- ⚠️ **Overdue Indicators**: Visual warnings for past-due tasks
- ✓ **Task Completion**: Toggle task completion with visual feedback
- 💾 **LocalStorage**: Automatic data persistence in browser
- 📱 **Responsive Design**: Works seamlessly on mobile, tablet, and desktop

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **date-fns** - Date manipulation library
- **CSS Modules** - Component-scoped styling
- **LocalStorage** - Client-side data persistence

## Getting Started

### Prerequisites

- Node.js 20.19.0+ or 22.12.0+
- npm 10+

### Installation

1. Clone the repository:
```bash
git clone https://github.com/KDahl007/todo-list-app2.git
cd todo-list-app2
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:5173`

## Usage

### Adding Tasks
1. Click the "+ Add Task" button in the navigation bar
2. Fill in the task title (required), description (optional), due date (required), and priority
3. Click "Create Task"

### Viewing Tasks
- **List View**: See upcoming tasks in a vertical list with search and filter options
- **Week View**: View tasks organized by day of the week
- **Month View**: See your full month at a glance with tasks on their due dates

### Managing Tasks
- Click any task to view full details
- Edit tasks by clicking the "Edit" button in the task detail modal
- Delete tasks with the "Delete" button (with confirmation)
- Mark tasks complete by checking the checkbox

### Search & Filter
- Use the search box to find tasks by title or description
- Filter by priority (All, High, Medium, Low)
- Toggle "Show completed tasks" to hide/show finished items

## Project Structure

```
todo-list-app2/
├── src/
│   ├── components/        # React components
│   │   ├── AddTaskModal.jsx
│   │   ├── EditTaskModal.jsx
│   │   ├── TaskDetailModal.jsx
│   │   ├── TaskItem.jsx
│   │   ├── TodoListView.jsx
│   │   ├── WeekView.jsx
│   │   ├── MonthView.jsx
│   │   └── ...
│   ├── contexts/          # React Context providers
│   │   └── TaskContext.jsx
│   ├── hooks/             # Custom React hooks
│   │   ├── useTasks.js
│   │   ├── useTaskFilter.js
│   │   └── useCalendarDays.js
│   ├── services/          # Business logic
│   │   └── storageService.js
│   ├── types/             # Type definitions (JSDoc)
│   │   ├── task.js
│   │   └── component-props.js
│   ├── utils/             # Utility functions
│   │   └── dateUtils.js
│   ├── App.jsx            # Root component
│   ├── main.jsx           # Entry point
│   └── index.css          # Global styles
├── data/                  # Data storage
│   └── tasks.json         # Task data (gitignored)
├── index.html             # HTML template
├── vite.config.js         # Vite configuration
└── package.json           # Dependencies
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Future Enhancements

- Database backend (PostgreSQL, MongoDB)
- User authentication
- Task categories/tags
- Recurring tasks
- Reminders/notifications
- Dark mode
- Task export (CSV, PDF)
- Collaboration features

## License

MIT

## Author

Built with Claude Code
