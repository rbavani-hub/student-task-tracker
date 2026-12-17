import { useState } from 'react'
import { PRIORITIES, STATUSES, SUBJECTS } from '../helpers.js'

// Chapter 5: useState  |  Chapter 6: Event Handling  |  Chapter 9: Forms & controlled inputs
function TaskForm({ onAddTask }) {
  const emptyForm = {
    title: '',
    subject: SUBJECTS[0],
    dueDate: '',
    priority: 'Medium',
    status: 'Pending',
  }

  const [formData, setFormData] = useState(emptyForm)
  const [error, setError] = useState('')

  // A single generic change handler works for every input (Chapter 6)
  function handleChange(event) {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault() // Chapter 6: preventing default form submit behavior

    if (formData.title.trim() === '') {
      setError('Please give the task a title.')
      return
    }

    onAddTask(formData) // Chapter 4: calling a function passed down as a prop
    setFormData(emptyForm) // reset the controlled form
    setError('')
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2>Add a New Task</h2>

      {error && (
  <p
    id="title-error"
    className="form-error"
    role="alert"
  >
    {error}
  </p>
)}

      <div className="form-row">
        <label htmlFor="title">Task Title</label>
        <input
  id="title"
  name="title"
  type="text"
  placeholder="e.g. Finish physics worksheet"
  value={formData.title}
  onChange={handleChange}
  aria-invalid={error ? "true" : "false"}
  aria-describedby={error ? "title-error" : undefined}
/>
      </div>

      <div className="form-grid">
        <div className="form-row">
          <label htmlFor="subject">Subject</label>
          <select
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
          >
            {SUBJECTS.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>
        </div>

        <div className="form-row">
          <label htmlFor="dueDate">Due Date</label>
          <input
            id="dueDate"
            name="dueDate"
            type="date"
            value={formData.dueDate}
            onChange={handleChange}
          />
        </div>

        <div className="form-row">
          <label htmlFor="priority">Priority</label>
          <select
            id="priority"
            name="priority"
            value={formData.priority}
            onChange={handleChange}
          >
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        <div className="form-row">
          <label htmlFor="status">Status</label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button type="submit" className="btn btn-primary">
        ➕ Add Task
      </button>
    </form>
  )
}

export default TaskForm
