import StatsGrid from '../../components/dashboard/StatsGrid.jsx';
import TaskBoard from '../../components/tasks/TaskBoard.jsx';

export default function DashboardPage() {
  return (
    <>
      <h1 className="sr-only">Dashboard</h1>
      <StatsGrid />
      <TaskBoard title="Task Overview" />
    </>
  );
}
