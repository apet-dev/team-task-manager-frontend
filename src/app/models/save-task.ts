export interface SaveTask {
    id: string;
    title: string;
    description?: string;
    priority: string;
    deadline: string;
    status?: string;
    assignee: string;
    createdBy: string;
}

export type SaveTaskPayload = Omit<SaveTask, 'id'>;
