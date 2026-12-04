import TaskCard from './TaskCard.jsx';
import TaskRow from './TaskRow.jsx';
import { useMediaQuery } from '../../hooks/useMediaQuery.js';

const HEADINGS = ['Task', 'Priority', 'Due date', 'Status', 'Created'];

/** A table on wide screens and stacked cards everywhere else. */
export default function TaskList({ tasks }) {
  const wide = useMediaQuery('(min-width: 80rem)');

  if (!wide) {
    return (
      <ul className="grid gap-3 border-t border-border p-4 sm:p-5 md:grid-cols-2">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </ul>
    );
  }

  return (
    <table className="w-full table-fixed border-t border-border text-left">
      <colgroup>
        <col />
        <col className="w-28" />
        <col className="w-36" />
        <col className="w-32" />
        <col className="w-32" />
        <col className="w-28" />
      </colgroup>
      <thead>
        <tr className="text-xs font-medium tracking-wider text-muted uppercase">
          {HEADINGS.map((heading, index) => (
            <th key={heading} scope="col" className={`py-3 font-medium ${index ? 'px-3' : 'pl-5'}`}>
              {heading}
            </th>
          ))}
          <th scope="col" className="py-3 pr-5 text-right font-medium">
            Actions
          </th>
        </tr>
      </thead>
      <tbody>
        {tasks.map((task) => (
          <TaskRow key={task.id} task={task} />
        ))}
      </tbody>
    </table>
  );
}
