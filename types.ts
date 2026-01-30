
export enum Priority {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High'
}

export interface Todo {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  priority: Priority;
  createdAt: number;
  dueDate?: string;
  subTasks: string[];
}

export interface AIResponse {
  description: string;
  subTasks: string[];
}
