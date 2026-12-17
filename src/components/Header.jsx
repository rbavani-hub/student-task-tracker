function Header({
  studentName,
  totalTasks,
  completedTasks,
  onLogout,
}) {
  const progress =
    totalTasks === 0
      ? 0
      : Math.round(
          (completedTasks / totalTasks) * 100
        )

  return (
    <header className="header">
      <div className="header-top">
        <div className="header-title">
          <h1>📚 Student Task Tracker</h1>

          <p className="subtitle">
            Welcome back, {studentName}!
          </p>
        </div>

        <div className="header-actions">
          <div className="progress-wrap">
            <span className="progress-label">
              {completedTasks}/{totalTasks} tasks completed (
              {progress}%)
            </span>

            <div
              className="progress-bar"
              role="progressbar"
              aria-valuenow={progress}
              aria-valuemin="0"
              aria-valuemax="100"
              aria-label="Task completion progress"
            >
              <div
                className="progress-fill"
                style={{
                  width: `${progress}%`,
                }}
              />
            </div>
          </div>

          <button
            type="button"
            className="btn btn-logout"
            onClick={onLogout}
            aria-label="Logout from Student Task Tracker"
          >
            🚪 Logout
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header