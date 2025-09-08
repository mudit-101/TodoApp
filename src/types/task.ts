export type Priority = "Critical" | "High" | "Medium" | "Low";

export interface Task {
  id: string;
  title: string;
  description?: string;
  done: boolean;
  deadline?: string;
  priority: Priority;
}
