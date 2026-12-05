export interface CreateTask {
    title: string;
    description?: string;
    priority: string;
    deadline: string;
    assignee: string;
    createdBy: string;
}

export type CreateTaskPayload = CreateTask;
