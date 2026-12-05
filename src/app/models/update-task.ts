export interface UpdateTask {
    id: number;
    title: string;
    description?: string;
    priority: string;
    deadline: string;
    status: string;
    assignee: string;
    createdBy: string;
}

export type UpdateTaskPayload = Omit<UpdateTask, 'id'>;
