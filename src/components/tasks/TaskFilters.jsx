import { Search, X } from 'lucide-react';
import { PRIORITY_OPTIONS, SORT_OPTIONS, STATUS_OPTIONS } from '../../utils/constants.js';
import Dropdown from './Dropdown.jsx';

export default function TaskFilters({ filters, onChange, statusOptions }) {
  const statuses = [{ value: '', label: 'All statuses' }, ...(statusOptions ?? STATUS_OPTIONS)];
  const priorities = [{ value: '', label: 'All priorities' }, ...PRIORITY_OPTIONS];

  return (
    <div
      className={`grid gap-3 p-4 sm:grid-cols-3 sm:p-5 ${
        statusOptions?.length === 0
          ? 'lg:grid-cols-[minmax(0,1fr)_11rem_13rem]'
          : 'lg:grid-cols-[minmax(0,1fr)_11rem_11rem_13rem]'
      }`}
    >
      <div className="relative sm:col-span-3 lg:col-span-1">
        <Search
          className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted"
          aria-hidden="true"
        />
        <input
          type="search"
          className="field pr-10 pl-10 [&::-webkit-search-cancel-button]:hidden"
          placeholder="Search tasks by title…"
          aria-label="Search tasks by title"
          maxLength={255}
          value={filters.search}
          onChange={(event) => onChange({ search: event.target.value })}
        />
        {filters.search && (
          <button
            type="button"
            aria-label="Clear search"
            className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-muted hover:text-text"
            onClick={() => onChange({ search: '' })}
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        )}
      </div>
      {statusOptions?.length !== 0 && (
        <Dropdown
          label="Status"
          value={filters.status}
          options={statuses}
          onChange={(status) => onChange({ status })}
        />
      )}
      <Dropdown
        label="Priority"
        value={filters.priority}
        options={priorities}
        onChange={(priority) => onChange({ priority })}
      />
      <Dropdown
        label="Sort by"
        value={filters.sort}
        options={SORT_OPTIONS}
        onChange={(sort) => onChange({ sort })}
      />
    </div>
  );
}
