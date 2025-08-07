import { NextFunction, Request, Response } from 'express';

import { ICreateTaskDto, ITaskListQuery } from '../interfaces/task.interface';
import { ITokenPayload } from '../interfaces/token.interface';
import { tasksService } from '../services/tasks.service';

class TasksController {
	public async getList(req: Request, res: Response, next: NextFunction) {
		try {
			const query = req.query as unknown as ITaskListQuery;
			const tokenPayload = req.res.locals.tokenPayload as ITokenPayload;
			const result = await tasksService.getList(query, tokenPayload.userId);
			res.status(200).json(result);
		} catch (err) {
			next(err);
		}
	}

	public async getById(req: Request, res: Response, next: NextFunction) {
		try {
			const tokenPayload = req.res.locals.tokenPayload as ITokenPayload;
			const result = await tasksService.getById(
				Number(req.params.taskId),
				tokenPayload.userId,
			);
			res.status(200).json(result);
		} catch (err) {
			next(err);
		}
	}

	public async create(req: Request, res: Response, next: NextFunction) {
		try {
			const tokenPayload = req.res.locals.tokenPayload as ITokenPayload;
			const dto = req.body as ICreateTaskDto;
			const result = await tasksService.create(dto, tokenPayload.userId);
			res.status(201).json(result);
		} catch (err) {
			next(err);
		}
	}

	public async update(req: Request, res: Response, next: NextFunction) {
		try {
			const tokenPayload = req.res.locals.tokenPayload as ITokenPayload;
			const result = await tasksService.update(
				Number(req.params.taskId),
				req.body,
				tokenPayload.userId,
			);
			res.status(200).json(result);
		} catch (err) {
			next(err);
		}
	}

	public async delete(req: Request, res: Response, next: NextFunction) {
		try {
			const tokenPayload = req.res.locals.tokenPayload as ITokenPayload;
			await tasksService.delete(Number(req.params.taskId), tokenPayload.userId);
			res.sendStatus(204);
		} catch (err) {
			next(err);
		}
	}
}

export const tasksController = new TasksController();
