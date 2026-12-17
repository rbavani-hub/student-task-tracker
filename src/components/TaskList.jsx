import TaskCard from './TaskCard.jsx'

// Chapter 8: Rendering lists with .map() and keys
// Chapter 7: Conditional rendering
function TaskList({
  tasks,
  onDelete,
  onStatusChange,
}) {
  // Empty state
  if (tasks.length === 0) {
    return (
      <section
        aria-labelledby="task-list-heading"
      >
        <h2
          id="task-list-heading"
          className="sr-only"
        >
          My Tasks
        </h2>

        <div
          className="empty-state"
          role="status"
        >
          <p>
            No tasks match your filters. 🎉
          </p>
        </div>
      </section>
    )
  }

  return (
    <section
      aria-labelledby="task-list-heading"
    >
      <h2
        id="task-list-heading"
        className="sr-only"
      >
        My Tasks
      </h2>

      <table className="task-table">
        <caption className="sr-only">
          List of student tasks with subject,
          due date, priority, status, and actions
        </caption>

        <thead>
          <tr>
            <th scope="col">Title</th>
            <th scope="col">Subject</th>
            <th scope="col">Due Date</th>
            <th scope="col">Priority</th>
            <th scope="col">Status</th>
            <th scope="col">Action</th>
          </tr>
        </thead>

        <tbody>
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={onDelete}
              onStatusChange={onStatusChange}
            />
          ))}
        </tbody>
      </table>
    </section>
  )
}

export default TaskList