export interface TodoTask {
  id: number;
  title: string;
  description?: string;
  isCompleted: boolean;
  createdAt: string;
  completedAt?: string;
}

export interface CreateTodoTaskDto {
  title: string;
  description?: string;
}

export interface UpdateTodoTaskDto {
  title: string;
  description?: string;
  isCompleted: boolean;
}