import joi from 'joi';
import { ETaskStatus } from '../enums/task-status.enum';

export class TaskValidator {
	private static title = joi.string().min(3).max(50).trim();
	private static description = joi.string().min(3).max(50).trim();
	private static status = joi.string().valid(...Object.values(ETaskStatus));

	public static create = joi.object({
		title: this.title.required(),
		description: this.description.required(),
		status: this.status.required(),
	});

	public static update = joi.object({
		title: this.title.optional(),
		description: this.description.optional(),
		status: this.status.optional(),
	});

	public static getListQuery = joi.object({
		limit: joi.number().min(1).max(100).default(10),
		page: joi.number().min(1).default(1),
		status: this.status.optional(),
	});
}
