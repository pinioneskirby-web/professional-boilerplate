
import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../services/authService';
import { UnauthorizedError } from '../utils/errors';
import { createLogger } from '../utils/logger';

const logger = createLogger('AuthMiddleware');

// Extend Express Request type to include user
declare global {
    namespace Express {
        interface Request {
            user?: {
                userId: number;
                email: string;
                role: 'admin' | 'user';
            };
        }
    }
}

/**
 * Authentication middleware
 * Validates JWT and gets the latest user data from database
 */
export const authMiddleware = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            throw new UnauthorizedError('No valid token provided');
        }

        const token = authHeader.split(' ')[1];

        if (!token) {
            throw new UnauthorizedError('No token provided');
        }

        // Get latest user data from database
        const user = await AuthService.getUserFromToken(token);

        req.user = {
            userId: user.id,
            email: user.email,
            role: user.role,
        };

        logger.debug('Token validated', {
            userId: user.id,
            role: user.role,
        });

        next();
    } catch (error) {
        if (error instanceof UnauthorizedError) {
            logger.warn('Authentication failed', {
                path: req.path,
                error: error.message,
            });

            next(error);
        } else {
            logger.error('Auth middleware error', { error });
            next(new UnauthorizedError('Authentication failed'));
        }
    }
};
