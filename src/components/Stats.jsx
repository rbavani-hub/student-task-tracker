// Chapter 4: Props & Chapter 7: Conditional rendering
function Stats({ tasks }) {
  const total = tasks.length

  const pending = tasks.filter(
    (task) => task.status === 'Pending'
  ).length

  const inProgress = tasks.filter(
    (task) => task.status === 'In Progress'
  ).length

  const completed = tasks.filter(
    (task) => task.status === 'Completed'
  ).length

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const overdue = tasks.filter((task) => {
    if (!task.dueDate || task.status === 'Completed') {
      return false
    }

    const dueDate = new Date(
      task.dueDate + 'T00:00:00'
    )

    return dueDate < today
  }).length

  const cards = [
    {
      label: 'Total Tasks',
      value: total,
      className: 'stat-total',
    },
    {
      label: 'Pending',
      value: pending,
      className: 'stat-pending',
    },
    {
      label: 'In Progress',
      value: inProgress,
      className: 'stat-progress',
    },
    {
      label: 'Completed',
      value: completed,
      className: 'stat-completed',
    },
  ]

  return (
    <section
      className="stats"
      aria-label="Task statistics"
    >
      {cards.map((card) => (
        <div
          key={card.label}
          className={`stat-card ${card.className}`}
        >
          <span className="stat-value">
            {card.value}
          </span>

          <span className="stat-label">
            {card.label}
          </span>
        </div>
      ))}

      {overdue > 0 && (
        <div className="stat-card stat-overdue">
          <span className="stat-value">
            {overdue}
          </span>

          <span className="stat-label">
            Overdue ⚠️
          </span>
        </div>
      )}
    </section>
  )
}

export default Stats