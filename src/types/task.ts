export type Filter = 'all' | 'active' | 'done';

export interface Task {
  id: string;
  text: string;
  done: boolean;
}
