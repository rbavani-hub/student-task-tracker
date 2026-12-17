import {
  getPriorityClass,
  getStatusClass,
  formatDate,
  isOverdue,
  STATUSES,
} from '../helpers.js'

// Chapter 3 & 4: Components & Props
// Chapter 6: Event handling
// Chapter 7: Conditional rendering
function TaskCard({
  task,
  onDelete,
  onStatusChange,
}) {
  const overdue = isOverdue(
    task.dueDate,
    task.status
  )

  return (
    <tr
      className={`task-row ${
        task.status === 'Completed'
          ? 'row-done'
          : ''
      }`}
    >
      <td>
        <span
          className={
            task.status === 'Completed'
              ? 'title-done'
              : ''
          }
        >
          {task.title}
        </span>

        {overdue && (
          <span className="badge badge-overdue">
            Overdue
          </span>
        )}
      </td>

      <td>{task.subject}</td>

      <td>{formatDate(task.dueDate)}</td>

      <td>
        <span
          className={getPriorityClass(
            task.priority
          )}
        >
          {task.priority}
        </span>
      </td>

      <td>
        <select
          className={getStatusClass(
            task.status
          )}
          value={task.status}
          aria-label={`Status for ${task.title}`}
          onChange={(event) =>
            onStatusChange(
              task.id,
              event.target.value
            )
          }
        >
          {STATUSES.map((status) => (
            <option
              key={status}
              value={status}
            >
              {status}
            </option>
          ))}
        </select>
      </td>

      <td>
        <button
          type="button"
          className="btn btn-delete"
          onClick={() => onDelete(task.id)}
          aria-label={`Delete task: ${task.title}`}
        >
          🗑️ Delete
        </button>
      </td>
    </tr>
  )
}

export default TaskCard