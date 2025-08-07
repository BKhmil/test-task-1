import { ApiError } from '../errors/api.error';
import {
	ICreateTaskDto,
	ITask,
	ITaskListQuery,
	ITaskResponseDto,
	IUpdateTaskDto,
} from '../interfaces/task.interface';
import { taskPresenter } from '../presenters/task.presenter';
import { taskRepository } from '../repositories/task.repository';

class TasksService {
	public async getList(
		query: ITaskListQuery,
		userId: number,
	): Promise<{
		tasks: ITaskResponseDto[];
		total: number;
		page: number;
		limit: number;
	}> {
		const tasks = await taskRepository.getByUserIdWithPagination(userId, query);
		return {
			tasks: tasks.tasks.map((task) => taskPresenter.toResponse(task)),
			total: tasks.total,
			page: tasks.page,
			limit: tasks.limit,
		};
	}

	public async getById(
		taskId: number,
		userId: number,
	): Promise<ITaskResponseDto> {
		const task = await this.taskExistsOrThrow(taskId, userId);
		return taskPresenter.toResponse(task);
	}

	public async create(
		dto: ICreateTaskDto,
		userId: number,
	): Promise<ITaskResponseDto> {
		const task = await taskRepository.create(dto, userId);
		return taskPresenter.toResponse(task);
	}

	public async update(
		taskId: number,
		dto: IUpdateTaskDto,
		userId: number,
	): Promise<ITaskResponseDto> {
		await this.taskExistsOrThrow(taskId, userId);
		const updatedTask = await taskRepository.update(taskId, dto);
		if (!updatedTask) throw new ApiError('Task not found', 404);
		return taskPresenter.toResponse(updatedTask);
	}

	public async delete(taskId: number, userId: number): Promise<void> {
		await this.taskExistsOrThrow(taskId, userId);
		await taskRepository.delete(taskId);
	}

	private async taskExistsOrThrow(
		taskId: number,
		userId: number,
	): Promise<ITask> {
		const task = await taskRepository.getById(taskId);
		if (!task) throw new ApiError('Task not found', 404);
		this.checkHasAccessOrThrow(userId, task.userId);
		return task;
	}

	private checkHasAccessOrThrow(userId: number, taskUserId: number): void {
		if (userId !== taskUserId) {
			throw new ApiError('Forbidden', 403);
		}
	}
}

export const tasksService = new TasksService();
