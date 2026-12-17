// Plain JavaScript helpers used across components (Chapter 1: JavaScript basics)

export const PRIORITIES = ['Low', 'Medium', 'High']
export const STATUSES = ['Pending', 'In Progress', 'Completed']
export const SUBJECTS = [
  'Math',
  'Science',
  'English',
  'History',
  'Computer Science',
  'Other',
]

// Returns a CSS class name based on task priority
export function getPriorityClass(priority) {
  switch (priority) {
    case 'High':
      return 'badge badge-high'
    case 'Medium':
      return 'badge badge-medium'
    case 'Low':
      return 'badge badge-low'
    default:
      return 'badge'
  }
}

// Returns a CSS class name based on task status
export function getStatusClass(status) {
  switch (status) {
    case 'Completed':
      return 'badge badge-completed'
    case 'In Progress':
      return 'badge badge-progress'
    case 'Pending':
      return 'badge badge-pending'
    default:
      return 'badge'
  }
}

// Formats an ISO date string (yyyy-mm-dd) into a friendlier display string
export function formatDate(dateString) {
  if (!dateString) return 'No due date'
  const date = new Date(dateString + 'T00:00:00')
  if (isNaN(date.getTime())) return 'No due date'
  return date.toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  })
}

// Checks whether a due date is before today (and task isn't completed)
export function isOverdue(dateString, status) {
  if (!dateString || status === 'Completed') return false
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const due = new Date(dateString + 'T00:00:00')
  return due.getTime() < today.getTime()
}

// Generates a simple unique id (good enough for a client-side demo app)
export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
}
