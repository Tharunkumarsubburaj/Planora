import { CircleCheckBig, Clock3, ListTodo, TriangleAlert } from 'lucide-react';
import { useStatistics } from '../../hooks/useStatistics.js';
import { useTaskActions } from '../../hooks/useTaskActions.js';
import Button from '../common/Button.jsx';
import StatCard from './StatCard.jsx';

export default function StatsGrid() {
  const { data, error } = useStatistics();
  const { refresh } = useTaskActions();
  const percent = data?.total ? Math.round((data.completed / data.total) * 100) : 0;

  const cards = [
    {
      label: 'Total Tasks',
      value: data?.total,
      icon: ListTodo,
      tone: 'bg-primary/30 text-accent',
      note: 'Everything on your list',
    },
    {
      label: 'Completed Tasks',
      value: data?.completed,
      icon: CircleCheckBig,
      tone: 'bg-success/15 text-success',
      note: `${percent}% of all tasks`,
    },
    {
      label: 'Pending Tasks',
      value: data?.pending,
      icon: Clock3,
      tone: 'bg-warning/15 text-warning',
      note: data ? `Plus ${data.inProgress} in progress` : 'Waiting to start',
    },
    {
      label: 'Overdue Tasks',
      value: data?.overdue,
      icon: TriangleAlert,
      tone: 'bg-danger/15 text-danger',
      note: 'Past due and not completed',
    },
  ];

  return (
    <section aria-label="Task statistics">
      {error && (
        <div
          role="alert"
          className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-danger/40 bg-danger/10 px-4 py-3 text-sm"
        >
          <span>Statistics could not be refreshed. {error}</span>
          <Button variant="secondary" onClick={refresh}>
            Retry
          </Button>
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card, index) => (
          <StatCard key={card.label} {...card} delay={index * 70} />
        ))}
      </div>
    </section>
  );
}
