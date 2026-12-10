
import Joi from 'joi';

export const createTaskSchema = Joi.object({
    title: Joi.string()
        .trim()
        .min(2)
        .max(150)
        .required()
        .messages({
            'string.empty': 'Task title is required',
            'string.min': 'Task title must be at least 2 characters',
            'string.max': 'Task title must not exceed 150 characters',
            'any.required': 'Task title is required',
        }),

    description: Joi.string()
        .allow('', null)
        .optional(),

    priority: Joi.string()
        .valid('high', 'medium', 'low')
        .default('medium'),

    dueDate: Joi.date()
        .iso()
        .allow(null)
        .optional(),

    userId: Joi.number()
        .integer()
        .positive()
        .optional(),
});

export const updateTaskSchema = Joi.object({
    title: Joi.string().trim().min(2).max(150),
    description: Joi.string().allow('', null),
    priority: Joi.string().valid('high', 'medium', 'low'),
    status: Joi.string().valid('pending', 'done'),
    dueDate: Joi.date().iso().allow(null),

    userId: Joi.number()
        .integer()
        .positive()
        .optional(),

}).min(1);

export const taskIdParamSchema = Joi.object({
    id: Joi.number().integer().positive().required(),
});

export const taskStatusSchema = Joi.object({
    status: Joi.string()
        .valid('pending', 'done')
        .required(),
});
