
import { Request, Response } from 'express';
import { TaskService } from '../services/taskService';
import {
    sendSuccess,
    sendCreated,
    sendNoContent
} from '../utils/response';

export class TaskController {

    static async getAll(req: Request, res: Response) {
        const { userId, role } = req.user!;

        const tasks = await TaskService.findAll(userId, role);

        sendSuccess(res, tasks);
    }

    static async getById(req: Request, res: Response) {
        const { userId, role } = req.user!;
        const id = Number(req.params.id);

        const task = await TaskService.findById(id, userId, role);

        sendSuccess(res, task);
    }

    static async create(req: Request, res: Response) {
        const { userId, role } = req.user!;

        const task = await TaskService.create(
            userId,
            role,
            req.body
        );

        sendCreated(res, task, 'Task created successfully');
    }

    static async update(req: Request, res: Response) {
        const { userId, role } = req.user!;
        const id = Number(req.params.id);

        const task = await TaskService.update(
            id,
            userId,
            role,
            req.body
        );

        sendSuccess(res, task, 'Task updated successfully');
    }

    static async toggleDisabled(req: Request, res: Response) {
        const { userId, role } = req.user!;
        const id = Number(req.params.id);

        const task = await TaskService.toggleDisabled(
            id,
            userId,
            role
        );

        sendSuccess(res, task, 'Task status updated successfully');
    }

    static async delete(req: Request, res: Response) {
        const { userId, role } = req.user!;
        const id = Number(req.params.id);

        await TaskService.delete(id, userId, role);

        sendNoContent(res);
    }
}
