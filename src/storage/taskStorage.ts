import AsyncStorage from '@react-native-async-storage/async-storage';
import {Task} from '../types/Task';

const TASKS_KEY = '@taskmanager_tasks';

export const loadTasks = async (): Promise<Task[]> => {
  const json = await AsyncStorage.getItem(TASKS_KEY);
  return json ? JSON.parse(json) : [];
};

export const saveTasks = async (tasks: Task[]): Promise<void> => {
  await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
};
