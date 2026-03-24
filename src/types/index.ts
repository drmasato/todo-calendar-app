export type TodoId = string;

export interface Todo {
    id: TodoId;
    title: string;
    description?: string;
    date: string; // ISO 8601 format (YYYY-MM-DD)
    completed: boolean;
    createdAt: number; // timestamp
}

export type TodoInput = Omit<Todo, 'id' | 'createdAt' | 'completed'>;
