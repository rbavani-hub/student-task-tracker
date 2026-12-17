import { useState, useEffect, useMemo } from 'react'
import Header from './components/Header.jsx'
import Stats from './components/Stats.jsx'
import TaskForm from './components/TaskForm.jsx'
import FilterBar from './components/FilterBar.jsx'
import TaskList from './components/TaskList.jsx'
import Login from './components/Login.jsx'
import { generateId } from './helpers.js'

const STORAGE_KEY = 'student-task-tracker-tasks'
const USER_KEY = 'student-task-tracker-user'

const STARTER_TASKS = [
  {
    id: generateId(),
    title: "Read Chapter 4 - Newton's Laws",
    subject: 'Science',
    dueDate: new Date().toISOString().slice(0, 10),
    priority: 'High',
    status: 'Pending',
  },
  {
    id: generateId(),
    title: 'Finish algebra worksheet',
    subject: 'Math',
    dueDate: new Date(Date.now() + 86400000)
      .toISOString()
      .slice(0, 10),
    priority: 'Medium',
    status: 'In Progress',
  },
  {
    id: generateId(),
    title: 'Essay draft: Civil War causes',
    subject: 'History',
    dueDate: new Date(Date.now() - 86400000)
      .toISOString()
      .slice(0, 10),
    priority: 'High',
    status: 'Pending',
  },
]

function App() {
  // Check whether a user is already logged in
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem(USER_KEY)
      return savedUser ? JSON.parse(savedUser) : null
    } catch (error) {
      return null
    }
  })

  // Task state
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : STARTER_TASKS
    } catch (error) {
      return STARTER_TASKS
    }
  })

  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [subjectFilter, setSubjectFilter] = useState('All')
  const [sortOrder, setSortOrder] = useState('dueDate')

  // Save tasks whenever they change
  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(tasks)
    )
  }, [tasks])

  // Login
  function handleLogin(loggedInUser) {
    setUser(loggedInUser)

    localStorage.setItem(
      USER_KEY,
      JSON.stringify(loggedInUser)
    )
  }

  // Logout
  function handleLogout() {
    localStorage.removeItem(USER_KEY)

    setUser(null)

    // Reset filters after logout
    setSearchTerm('')
    setStatusFilter('All')
    setSubjectFilter('All')
    setSortOrder('dueDate')
  }

  // Add task
  function addTask(newTaskData) {
    const newTask = {
      id: generateId(),
      ...newTaskData,
    }

    setTasks((prevTasks) => [
      ...prevTasks,
      newTask,
    ])
  }

  // Delete task
  function deleteTask(id) {
    setTasks((prevTasks) =>
      prevTasks.filter((task) => task.id !== id)
    )
  }

  // Update task status
  function updateTaskStatus(id, newStatus) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? { ...task, status: newStatus }
          : task
      )
    )
  }

  // Search + filter + sort
  const visibleTasks = useMemo(() => {
    let result = [...tasks]

    if (searchTerm.trim() !== '') {
      const term = searchTerm.toLowerCase()

      result = result.filter((task) =>
        task.title.toLowerCase().includes(term)
      )
    }

    if (statusFilter !== 'All') {
      result = result.filter(
        (task) => task.status === statusFilter
      )
    }

    if (subjectFilter !== 'All') {
      result = result.filter(
        (task) => task.subject === subjectFilter
      )
    }

    const priorityRank = {
      High: 0,
      Medium: 1,
      Low: 2,
    }

    result.sort((a, b) => {
      if (sortOrder === 'priority') {
        return (
          priorityRank[a.priority] -
          priorityRank[b.priority]
        )
      }

      if (sortOrder === 'title') {
        return a.title.localeCompare(b.title)
      }

      if (!a.dueDate) return 1
      if (!b.dueDate) return -1

      return (
        new Date(a.dueDate) -
        new Date(b.dueDate)
      )
    })

    return result
  }, [
    tasks,
    searchTerm,
    statusFilter,
    subjectFilter,
    sortOrder,
  ])

  const completedCount = tasks.filter(
    (task) => task.status === 'Completed'
  ).length

  // If user is not logged in, show Login page
  if (!user) {
    return <Login onLogin={handleLogin} />
  }

  // Logged-in application
  return (
    <div className="app">
      <Header
        studentName={user.name}
        totalTasks={tasks.length}
        completedTasks={completedCount}
        onLogout={handleLogout}
      />

      <main className="main-content">
        <Stats tasks={tasks} />

        <TaskForm onAddTask={addTask} />

        <FilterBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          subjectFilter={subjectFilter}
          onSubjectFilterChange={setSubjectFilter}
          sortOrder={sortOrder}
          onSortOrderChange={setSortOrder}
        />

        <TaskList
          tasks={visibleTasks}
          onDelete={deleteTask}
          onStatusChange={updateTaskStatus}
        />
      </main>

      <footer className="footer">
        <p>Student Task Tracker © 2026</p>
      </footer>
    </div>
  )
}

export default App