import { Router } from 'express';
import { tasksController } from '../controllers/tasks.controller';
import { userController } from '../controllers/user.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { commonMiddleware } from '../middlewares/common.middleware';
import { TaskValidator } from '../validators/task.validator';

const router = Router();

router.get('/me', authMiddleware.checkAccessToken, userController.getMe);

router.get(
	'/me/tasks',
	authMiddleware.checkAccessToken,
	commonMiddleware.validateQuery(TaskValidator.getListQuery),
	tasksController.getList,
);

router.get(
	'/me/tasks/:taskId',
	authMiddleware.checkAccessToken,
	commonMiddleware.isIdValid('taskId'),
	tasksController.getById,
);

router.post(
	'/me/tasks',
	authMiddleware.checkAccessToken,
	commonMiddleware.validateBody(TaskValidator.create),
	tasksController.create,
);
router.put(
	'/me/tasks/:taskId',
	authMiddleware.checkAccessToken,
	commonMiddleware.isIdValid('taskId'),
	commonMiddleware.validateBody(TaskValidator.update),
	tasksController.update,
);

router.delete(
	'/me/tasks/:taskId',
	authMiddleware.checkAccessToken,
	commonMiddleware.isIdValid('taskId'),
	tasksController.delete,
);

export const userRouter = router;
