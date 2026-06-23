export interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  createdAt: string;
  scheduledAt?: string;
  category?: string;
  taskType?: string;
}
