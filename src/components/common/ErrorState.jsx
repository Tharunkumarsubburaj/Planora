import { RefreshCw, TriangleAlert } from 'lucide-react';
import Button from './Button.jsx';
import EmptyState from './EmptyState.jsx';

export default function ErrorState({ message, onRetry }) {
  return (
    <div role="alert">
      <EmptyState
        icon={TriangleAlert}
        title="We couldn't load this"
        message={message}
        action={
          <Button variant="secondary" icon={RefreshCw} onClick={onRetry}>
            Try again
          </Button>
        }
      />
    </div>
  );
}
