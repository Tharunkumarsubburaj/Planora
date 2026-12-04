import { taskService } from '../services/taskService.js';
import { useFetch } from './useFetch.js';
import { useTaskActions } from './useTaskActions.js';

export function useStatistics() {
  const { version } = useTaskActions();
  return useFetch((signal) => taskService.getStatistics(signal), version);
}
