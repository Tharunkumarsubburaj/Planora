import { ClipboardList, Plus, SearchX } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useDebounce } from '../../hooks/useDebounce.js';
import { useTaskActions } from '../../hooks/useTaskActions.js';
import { useTasks } from '../../hooks/useTasks.js';
import { PAGE_SIZE } from '../../utils/constants.js';
import Button from '../common/Button.jsx';
import EmptyState from '../common/EmptyState.jsx';
import ErrorState from '../common/ErrorState.jsx';
import Pagination from '../common/Pagination.jsx';
import Spinner from '../common/Spinner.jsx';
import TaskFilters from './TaskFilters.jsx';
import TaskList from './TaskList.jsx';

const DEFAULT_FILTERS = { search: '', status: '', priority: '', sort: 'created_at:desc' };

/**
 * Searchable, filterable, paginated task list.
 * baseStatus: always applied unless the user picks a narrower status.
 * statusOptions: choices for the status filter; [] hides it.
 */
export default function TaskBoard({
  title,
  baseStatus = '',
  statusOptions,
  emptyTitle = 'No tasks yet',
  emptyMessage = 'Create your first task and it will appear here.',
}) {
  const { openCreate, refresh } = useTaskActions();
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [page, setPage] = useState(1);
  const search = useDebounce(filters.search.trim());
  const [sortBy, order] = filters.sort.split(':');

  const { data, error, loading } = useTasks({
    search,
    status: filters.status || baseStatus,
    priority: filters.priority,
    sortBy,
    order,
    page,
    limit: PAGE_SIZE,
  });

  // The server clamps the page, for example after deleting the last task on it.
  useEffect(() => {
    if (!loading && !error && data && data.pagination.page < page) {
      setPage(data.pagination.page);
    }
  }, [data, loading, error, page]);

  const updateFilters = (changes) => {
    setFilters((current) => ({ ...current, ...changes }));
    setPage(1);
  };

  const isFiltered = Boolean(filters.search || filters.status || filters.priority);

  let body;
  if (error) {
    body = (
      <div className="border-t border-border">
        <ErrorState message={error} onRetry={refresh} />
      </div>
    );
  } else if (!data) {
    body = (
      <div className="grid place-items-center border-t border-border py-20 text-accent">
        <Spinner label="Loading tasks" />
      </div>
    );
  } else if (data.tasks.length === 0) {
    body = (
      <div className="border-t border-border">
        {isFiltered ? (
          <EmptyState
            icon={SearchX}
            title="No matching tasks"
            message="Try a different search term or clear the filters."
            action={
              <Button variant="secondary" onClick={() => updateFilters(DEFAULT_FILTERS)}>
                Clear filters
              </Button>
            }
          />
        ) : (
          <EmptyState
            icon={ClipboardList}
            title={emptyTitle}
            message={emptyMessage}
            action={
              <Button icon={Plus} onClick={openCreate}>
                Add new task
              </Button>
            }
          />
        )}
      </div>
    );
  } else {
    body = (
      <>
        <div className={`transition-opacity duration-200 ${loading ? 'opacity-60' : ''}`}>
          <TaskList tasks={data.tasks} />
        </div>
        <Pagination pagination={data.pagination} onChange={setPage} disabled={loading} />
      </>
    );
  }

  return (
    <section className="card animate-rise [animation-delay:200ms]" aria-busy={loading}>
      <div className="flex items-center justify-between gap-3 px-4 pt-5 sm:px-5">
        <h2 className="font-display text-xl font-semibold">{title}</h2>
        {loading && data && (
          <span className="text-accent">
            <Spinner size="sm" label="Refreshing tasks" />
          </span>
        )}
      </div>
      <TaskFilters filters={filters} onChange={updateFilters} statusOptions={statusOptions} />
      {body}
    </section>
  );
}
