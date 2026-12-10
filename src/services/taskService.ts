import { AppDataSource } from '../config/data-source';
import { Task } from '../entities/Task';
import { User } from '../entities/User';
import {
    NotFoundError,
    ForbiddenError,
    BadRequestError
} from '../utils/errors';
import { createLogger } from '../utils/logger';

const logger = createLogger('TaskService');
const taskRepository = AppDataSource.getRepository(Task);
const userRepository = AppDataSource.getRepository(User);

export class TaskService {

static async findAll(userId: number, role: 'admin' | 'user') {
        const query = taskRepository
            .createQueryBuilder('task')
            .leftJoinAndSelect('task.user', 'user')
            .orderBy('task.createdAt', 'DESC');

if (role !== 'admin') {
            query.where('task.userId = :userId', { userId });
        }

        const tasks = await query.getMany();

return tasks.map(task => ({
            ...task,
            user: task.user ? {
                id: task.user.id,
                name: task.user.name,
                email: task.user.email,
                isActive: task.user.isActive
            } : undefined
        }));
    }

static async findById(
        id: number,
        userId: number,
        role: 'admin' | 'user'
    ) {
        const task = await taskRepository.findOne({
            where: { id },
            relations: { user: true }
        });

if (!task) {
            throw new NotFoundError('Task', id);
        }

if (role !== 'admin' && task.userId !== userId) {
            throw new ForbiddenError(
                'You can only access your own tasks'
            );
        }

return task;
    }

static async create(
        userId: number,
        role: 'admin' | 'user',
        data: {
            title: string;
            description?: string;
            priority?: 'high' | 'medium' | 'low';
            dueDate?: string | null;
            userId?: number;
        }
    ) {
        const title = data.title?.trim();

if (!title || title.length < 2) {
            throw new BadRequestError(
                'Task title must be at least 2 characters'
            );
        }

        let assignedUserId = userId;

if (role === 'admin' && data.userId !== undefined) {
            const assignedUser = await userRepository.findOne({
                where: { id: data.userId }
            });

if (!assignedUser) {
                throw new NotFoundError('User', data.userId);
            }

assignedUserId = assignedUser.id;
        }

const task = taskRepository.create({
            title,
            description: data.description?.trim() || null,
            priority: data.priority || 'medium',
            dueDate: data.dueDate ? new Date(data.dueDate) : null,
            status: 'pending',
            isDisabled: false,
            userId: assignedUserId
        });

        const savedTask = await taskRepository.save(task);

logger.info('Task created', {
            taskId: savedTask.id,
            userId: assignedUserId
        });

return savedTask;
    }

static async update(
        id: number,
        userId: number,
        role: 'admin' | 'user',
        data: {
            title?: string;
            description?: string | null;
            priority?: 'high' | 'medium' | 'low';
            status?: 'pending' | 'done';
            dueDate?: string | null;
            userId?: number;
        }
    ) {
        const task = await this.findById(id, userId, role);

if (data.title !== undefined) {
            const title = data.title.trim();

if (title.length < 2) {
                throw new BadRequestError(
                    'Task title must be at least 2 characters'
                );
            }

task.title = title;
        }

if (data.description !== undefined) {
            task.description = data.description?.trim() || null;
        }

if (data.priority !== undefined) {
            task.priority = data.priority;
        }

if (data.status !== undefined) {
            task.status = data.status;
        }

if (data.dueDate !== undefined) {
            task.dueDate = data.dueDate
                ? new Date(data.dueDate)
                : null;
        }

// Only admins can reassign tasks
        if (data.userId !== undefined) {
            if (role !== 'admin') {
                throw new ForbiddenError(
                    'Only admins can reassign tasks'
                );
            }

if (!Number.isInteger(data.userId) || data.userId <= 0) {
                throw new BadRequestError(
                    'Please select a valid user'
                );
            }

const assignedUser = await userRepository.findOne({
                where: { id: data.userId }
            });

if (!assignedUser) {
                throw new NotFoundError('User', data.userId);
            }

task.userId = assignedUser.id;
        }

        const updatedTask = await taskRepository.save(task);

logger.info('Task updated', {
            taskId: id,
            userId
        });

return updatedTask;
    }

static async toggleDisabled(
        id: number,
        userId: number,
        role: 'admin' | 'user'
    ) {
        const task = await this.findById(id, userId, role);

        task.isDisabled = !task.isDisabled;

return taskRepository.save(task);
    }

static async delete(
        id: number,
        userId: number,
        role: 'admin' | 'user'
    ): Promise<void> {
        const task = await this.findById(id, userId, role);

        await taskRepository.remove(task);

logger.info('Task deleted', {
            taskId: id,
            userId
        });
    }
}
