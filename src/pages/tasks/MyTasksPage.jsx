import TaskBoard from '../../components/tasks/TaskBoard.jsx';
import TaskPageHeading from './TaskPageHeading.jsx';

export default function MyTasksPage() {
  return (
    <>
      <TaskPageHeading title="My Tasks" subtitle="Every task you have created." />
      <TaskBoard title="All tasks" />
    </>
  );
}
