import {
	ITask,
	ITaskList,
	ITaskListResponseDto,
	ITaskResponseDto,
} from '../interfaces/task.interface';

class TaskPresenter {
	public toResponse(entity: ITask): ITaskResponseDto {
		return {
			id: entity.id,
			title: entity.title,
			description: entity.description,
			status: entity.status,
		};
	}

	public toListResponse(entity: ITaskList): ITaskListResponseDto {
		return {
			tasks: entity.tasks.map((task) => this.toResponse(task)),
			total: entity.total,
			page: entity.page,
			limit: entity.limit,
		};
	}
}

export const taskPresenter = new TaskPresenter();
