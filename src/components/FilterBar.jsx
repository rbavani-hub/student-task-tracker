import {
  STATUSES,
  SUBJECTS,
} from '../helpers.js'

// Chapter 4: Props
// Chapter 6: Event handling
function FilterBar({
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  subjectFilter,
  onSubjectFilterChange,
  sortOrder,
  onSortOrderChange,
}) {
  return (
    <section
      className="filter-bar"
      aria-label="Task filters"
    >
      <div className="filter-group">
        <label htmlFor="searchTasks">
          Search tasks
        </label>

        <input
          id="searchTasks"
          type="text"
          className="search-input"
          placeholder="Search tasks..."
          value={searchTerm}
          onChange={(event) =>
            onSearchChange(event.target.value)
          }
        />
      </div>

      <div className="filter-group">
        <label htmlFor="statusFilter">
          Filter by status
        </label>

        <select
          id="statusFilter"
          value={statusFilter}
          onChange={(event) =>
            onStatusFilterChange(
              event.target.value
            )
          }
        >
          <option value="All">
            All Statuses
          </option>

          {STATUSES.map((status) => (
            <option
              key={status}
              value={status}
            >
              {status}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="subjectFilter">
          Filter by subject
        </label>

        <select
          id="subjectFilter"
          value={subjectFilter}
          onChange={(event) =>
            onSubjectFilterChange(
              event.target.value
            )
          }
        >
          <option value="All">
            All Subjects
          </option>

          {SUBJECTS.map((subject) => (
            <option
              key={subject}
              value={subject}
            >
              {subject}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="sortTasks">
          Sort tasks
        </label>

        <select
          id="sortTasks"
          value={sortOrder}
          onChange={(event) =>
            onSortOrderChange(
              event.target.value
            )
          }
        >
          <option value="dueDate">
            Sort by Due Date
          </option>

          <option value="priority">
            Sort by Priority
          </option>

          <option value="title">
            Sort by Title
          </option>
        </select>
      </div>
    </section>
  )
}

export default FilterBar