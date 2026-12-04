import Spinner from './Spinner.jsx';

export default function FullPageLoader() {
  return (
    <div className="grid min-h-dvh place-items-center text-accent">
      <Spinner label="Loading your workspace" />
    </div>
  );
}
