
import { Request, Response, NextFunction } from 'express';
import { ForbiddenError, UnauthorizedError } from '../utils/errors';

/**
 * Admin authorization middleware
 * Must be used after authMiddleware
 */
export const adminMiddleware = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    if (!req.user) {
        return next(new UnauthorizedError('Authentication required'));
    }

    if (req.user.role !== 'admin') {
        return next(
            new ForbiddenError('Admin access only')
        );
    }

    next();
};
