import { taskService } from '../services/taskService.js';
import { useFetch } from './useFetch.js';
import { useTaskActions } from './useTaskActions.js';

export function useTasks(params) {
  const { version } = useTaskActions();
  const key = JSON.stringify([params, version]);
  return useFetch((signal) => taskService.getAll(params, signal), key);
}
