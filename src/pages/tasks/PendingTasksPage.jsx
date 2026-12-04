import TaskBoard from '../../components/tasks/TaskBoard.jsx';
import { STATUS_OPTIONS } from '../../utils/constants.js';
import TaskPageHeading from './TaskPageHeading.jsx';

const OPEN_STATUSES = STATUS_OPTIONS.filter((option) => option.value !== 'completed');

export default function PendingTasksPage() {
  return (
    <>
      <TaskPageHeading
        title="Pending Tasks"
        subtitle="Everything still open, including tasks in progress."
      />
      <TaskBoard
        title="To do"
        baseStatus="open"
        statusOptions={OPEN_STATUSES}
        emptyTitle="You're all caught up"
        emptyMessage="There are no open tasks right now."
      />
    </>
  );
}
