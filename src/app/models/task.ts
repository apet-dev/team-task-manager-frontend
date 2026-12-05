export interface Task {
    id: number;
    title: string;
    description?: string;
    priority: string;
    deadline: string;
    status: string;
    assignee: string;
    createdBy: string;
    createdAt: string;
    updatedAt: string;
}

export type TaskPayload = Omit<Task, 'id'>;
