import React, {createContext, useContext, useState, useEffect, useCallback, ReactNode} from 'react';
import {Task} from '../types/Task';
import {loadTasks, saveTasks} from '../storage/taskStorage';
import * as api from '../storage/taskApi';

interface TaskContextType {
  tasks: Task[];
  loading: boolean;
  refreshing: boolean;
  refresh: () => Promise<void>;
  addTask: (title: string, description: string, extra?: {scheduledAt?: string; category?: string; taskType?: string}) => Promise<void>;
  updateTask: (id: string, title: string, description: string, extra?: {scheduledAt?: string; category?: string; taskType?: string}) => Promise<void>;
  toggleTask: (id: string) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
}

const TaskContext = createContext<TaskContextType | null>(null);

export const TaskProvider: React.FC<{children: ReactNode}> = ({children}) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const stored = await loadTasks();
        if (stored.length > 0) {
          setTasks(stored);
        } else {
          const data = await api.fetchTasks();
          const mapped: Task[] = data.map((t, i) => ({
            ...t,
            description: '',
            createdAt: new Date(Date.now() - i * 3600000).toISOString(),
          }));
          setTasks(mapped);
          await saveTasks(mapped);
        }
      } catch {
        setTasks([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const refresh = useCallback(async () => {
    setRefreshing(true);
    try {
      const data = await api.fetchTasks();
      const mapped: Task[] = data.map((t, i) => ({
        ...t,
        description: '',
        createdAt: new Date(Date.now() - i * 3600000).toISOString(),
      }));
      setTasks(mapped);
      await saveTasks(mapped);
    } catch {}
    finally {
      setRefreshing(false);
    }
  }, []);

  const addTask = useCallback(async (title: string, description: string, extra?: {scheduledAt?: string; category?: string; taskType?: string}) => {
    const task: Task = {
      id: Date.now().toString(),
      title: title.trim(),
      description: description.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
      ...extra,
    };
    api.createTask(task.title, task.completed).catch(() => {});
    setTasks(prev => {
      const next = [task, ...prev];
      saveTasks(next);
      return next;
    });
  }, []);

  const updateTask = useCallback(async (id: string, title: string, description: string, extra?: {scheduledAt?: string; category?: string; taskType?: string}) => {
    setTasks(prev => {
      const next = prev.map(t => {
        if (t.id !== id) return t;
        const updated = {...t, title: title.trim(), description: description.trim(), ...extra};
        api.updateTask(id, updated.title, updated.completed).catch(() => {});
        return updated;
      });
      saveTasks(next);
      return next;
    });
  }, []);

  const toggleTask = useCallback(async (id: string) => {
    setTasks(prev => {
      const next = prev.map(t => {
        if (t.id !== id) return t;
        const updated = {...t, completed: !t.completed};
        api.updateTask(id, updated.title, updated.completed).catch(() => {});
        return updated;
      });
      saveTasks(next);
      return next;
    });
  }, []);

  const deleteTask = useCallback(async (id: string) => {
    api.deleteTask(id).catch(() => {});
    setTasks(prev => {
      const next = prev.filter(t => t.id !== id);
      saveTasks(next);
      return next;
    });
  }, []);

  return (
    <TaskContext.Provider value={{tasks, loading, refreshing, refresh, addTask, updateTask, toggleTask, deleteTask}}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error('useTasks must be used within TaskProvider');
  return ctx;
};
