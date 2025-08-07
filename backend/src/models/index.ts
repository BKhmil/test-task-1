import { Task as TaskModel } from './task.model';
import { Token as TokenModel } from './token.model';
import { User as UserModel } from './user.model';

UserModel.hasMany(TaskModel, { foreignKey: 'userId', as: 'tasks' });
TaskModel.belongsTo(UserModel, { foreignKey: 'userId', as: 'user' });

UserModel.hasMany(TokenModel, { foreignKey: 'userId', as: 'tokens' });
TokenModel.belongsTo(UserModel, { foreignKey: 'userId', as: 'user' });

export { TaskModel as Task, TokenModel as Token, UserModel as User };
