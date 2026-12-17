import { useState } from 'react'

function Login({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    if (username.trim() === '' || password.trim() === '') {
      setError('Please enter both username and password.')
      return
    }

    // Demo credentials
    if (username === 'student' && password === '123456') {
      localStorage.setItem(
        'student-task-tracker-user',
        JSON.stringify({
          username: 'student',
          name: 'student',
        })
      )

      setError('')
      onLogin({
        username: 'student',
        name: 'student',
      })

      return
    }

    setError('Invalid username or password.')
  }

  return (
    <main className="login-page">
      <section
        className="login-card"
        aria-labelledby="login-heading"
      >
        <div className="login-logo" aria-hidden="true">
          📚
        </div>

        <h1 id="login-heading">Student Task Tracker</h1>

        <p className="login-subtitle">
          Login to manage your tasks and track your progress.
        </p>

        <form className="login-form" onSubmit={handleSubmit}>
          {error && (
            <p
              className="form-error login-error"
              role="alert"
              aria-live="assertive"
            >
              {error}
            </p>
          )}

          <div className="form-row">
            <label htmlFor="loginUsername">
              Username
            </label>

            <input
              id="loginUsername"
              name="username"
              type="text"
              autoComplete="username"
              placeholder="Enter username"
              value={username}
              onChange={(event) => {
                setUsername(event.target.value)
                setError('')
              }}
            />
          </div>

          <div className="form-row">
            <label htmlFor="loginPassword">
              Password
            </label>

            <input
              id="loginPassword"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="Enter password"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value)
                setError('')
              }}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary login-button"
          >
            🔐 Login
          </button>
        </form>

        <div className="demo-login-info">
          <p>Demo Login</p>
          <span>Username: student</span>
          <span>Password: 123456</span>
        </div>
      </section>
    </main>
  )
}

export default Login