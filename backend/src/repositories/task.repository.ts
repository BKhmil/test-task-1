import {
	ICreateTaskDto,
	ITask,
	ITaskList,
	ITaskListQuery,
	IUpdateTaskDto,
} from '../interfaces/task.interface';
import { Task } from '../models';

class TaskRepository {
	async getByUserIdWithPagination(
		userId: number,
		query: ITaskListQuery,
	): Promise<ITaskList> {
		const { page = 1, limit = 10, status } = query;
		const pageNumber = Number(page);
		const limitNumber = Number(limit);
		const offset = (pageNumber - 1) * limitNumber;

		const whereClause: any = { userId };
		if (status) {
			whereClause.status = status;
		}

		const { count, rows } = await Task.findAndCountAll({
			where: whereClause,
			limit: limitNumber,
			offset,
			order: [['id', 'DESC']],
		});

		return {
			tasks: rows,
			total: count,
			page: pageNumber,
			limit: limitNumber,
		};
	}

	async create(taskData: ICreateTaskDto, userId: number): Promise<ITask> {
		return await Task.create({ ...taskData, userId });
	}

	async getById(id: number): Promise<ITask | null> {
		return await Task.findByPk(id);
	}

	async getByUserId(userId: number): Promise<ITask[]> {
		return await Task.findAll({ where: { userId } });
	}

	async update(id: number, updateData: IUpdateTaskDto): Promise<ITask | null> {
		const task = await Task.findByPk(id);
		if (!task) return null;

		return await task.update(updateData);
	}

	async delete(id: number): Promise<void> {
		await Task.destroy({ where: { id } });
	}
}

export const taskRepository = new TaskRepository();
