import { DataTypes, Model } from 'sequelize';
import sequelize from '../configs/database';
import { ETaskStatus } from '../enums/task-status.enum';
import { ITask } from '../interfaces/task.interface';

export class Task extends Model<ITask> {
	declare id: number;
	declare title: string;
	declare description?: string;
	declare status: ETaskStatus;
	declare userId: number;
}

Task.init(
	{
		id: {
			type: DataTypes.INTEGER,
			autoIncrement: true,
			primaryKey: true,
		},
		title: {
			type: DataTypes.STRING,
			allowNull: false,
		},
		description: {
			type: DataTypes.STRING,
		},
		status: {
			type: DataTypes.ENUM(...Object.values(ETaskStatus)),
			allowNull: false,
			defaultValue: ETaskStatus.TODO,
		},
		userId: {
			type: DataTypes.INTEGER,
			allowNull: false,
		},
	},
	{
		sequelize,
		modelName: 'Task',
		tableName: 'tasks',
	},
);
