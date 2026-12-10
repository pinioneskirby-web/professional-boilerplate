
import { Router } from 'express';
import { TaskController } from '../controllers/taskController';
import { authMiddleware } from '../middleware/auth';
import { validate } from '../middleware/validate';
import {
    createTaskSchema,
    updateTaskSchema,
    taskIdParamSchema
} from '../dto/task.dto';
import { asyncHandler } from '../utils/asyncHandler';

export const taskRoutes = Router();

// Both admin and regular users can access task routes
taskRoutes.use(authMiddleware);

taskRoutes.get(
    '/',
    asyncHandler(TaskController.getAll)
);

taskRoutes.get(
    '/:id',
    validate(taskIdParamSchema, 'params'),
    asyncHandler(TaskController.getById)
);

taskRoutes.post(
    '/',
    validate(createTaskSchema),
    asyncHandler(TaskController.create)
);

taskRoutes.put(
    '/:id',
    validate(taskIdParamSchema, 'params'),
    validate(updateTaskSchema),
    asyncHandler(TaskController.update)
);

taskRoutes.patch(
    '/:id/disable',
    validate(taskIdParamSchema, 'params'),
    asyncHandler(TaskController.toggleDisabled)
);

taskRoutes.delete(
    '/:id',
    validate(taskIdParamSchema, 'params'),
    asyncHandler(TaskController.delete)
);
