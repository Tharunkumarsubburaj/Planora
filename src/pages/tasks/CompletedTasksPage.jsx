import TaskBoard from '../../components/tasks/TaskBoard.jsx';
import TaskPageHeading from './TaskPageHeading.jsx';

export default function CompletedTasksPage() {
  return (
    <>
      <TaskPageHeading title="Completed Tasks" subtitle="Work you have finished." />
      <TaskBoard
        title="Done"
        baseStatus="completed"
        statusOptions={[]}
        emptyTitle="Nothing completed yet"
        emptyMessage="Tick off a task and it will show up here."
      />
    </>
  );
}
