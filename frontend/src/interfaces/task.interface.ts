import type { ETaskStatus } from '../enums/task-status.enum';

export interface ITask {
	id: string;
	title: string;
	description: string;
	status: ETaskStatus;
}

export interface ITaskListQuery {
	page?: number;
	limit?: number;
	status?: ETaskStatus;
}

export interface ITaskListResponse {
	tasks: ITask[];
	total: number;
	page: number;
	limit: number;
}
