
import { Router } from 'express';
import { UserController } from '../controllers/userController';
import { validate } from '../middleware/validate';
import { authMiddleware } from '../middleware/auth';
import { adminMiddleware } from '../middleware/admin';
import {
    createUserSchema,
    updateUserSchema,
    changeUserRoleSchema,
    idParamSchema,
    paginationQuerySchema
} from '../dto/user.dto';
import { asyncHandler } from '../utils/asyncHandler';

export const userRoutes = Router();

// Protect all user management routes
userRoutes.use(authMiddleware);
userRoutes.use(adminMiddleware);

userRoutes.get(
    '/',
    validate(paginationQuerySchema, 'query'),
    asyncHandler(UserController.getAll)
);

userRoutes.get(
    '/:id',
    validate(idParamSchema, 'params'),
    asyncHandler(UserController.getById)
);

userRoutes.post(
    '/',
    validate(createUserSchema),
    asyncHandler(UserController.create)
);

// Change user role
userRoutes.put(
    '/:id/role',
    validate(idParamSchema, 'params'),
    validate(changeUserRoleSchema),
    asyncHandler(UserController.changeRole)
);

userRoutes.put(
    '/:id',
    validate(idParamSchema, 'params'),
    validate(updateUserSchema),
    asyncHandler(UserController.update)
);

userRoutes.delete(
    '/:id',
    validate(idParamSchema, 'params'),
    asyncHandler(UserController.delete)
);
