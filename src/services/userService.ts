
import { AppDataSource } from '../config/data-source';
import { User } from '../entities/User';
import { NotFoundError, ConflictError } from '../utils/errors';
import { createLogger } from '../utils/logger';
import bcrypt from 'bcrypt';

const logger = createLogger('UserService');
const userRepository = AppDataSource.getRepository(User);

interface FindAllOptions {
    page: number;
    limit: number;
    sort: string;
    order: 'ASC' | 'DESC';
}

export class UserService {
    static async findAll(options: FindAllOptions): Promise<[User[], number]> {
        const { page, limit, sort, order } = options;
        const skip = (page - 1) * limit;

        return userRepository.findAndCount({
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                isActive: true,
                age: true,
                createdAt: true,
                updatedAt: true,
            },
            order: { [sort]: order },
            skip,
            take: limit,
        });
    }

    static async findById(id: number): Promise<User> {
        const user = await userRepository.findOne({
            where: { id },
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                isActive: true,
                age: true,
                createdAt: true,
                updatedAt: true,
            },
        });

        if (!user) {
            throw new NotFoundError('User', id);
        }

        return user;
    }

    static async create(data: {
        name: string;
        email: string;
        password: string;
        age?: number;
    }): Promise<User> {
        const existing = await userRepository.findOne({
            where: { email: data.email }
        });

        if (existing) {
            throw new ConflictError('A user with this email already exists');
        }

        const hashedPassword = await bcrypt.hash(data.password, 10);

        const user = userRepository.create({
            name: data.name,
            email: data.email,
            password: hashedPassword,
            age: data.age,
            role: 'user',
            isVerified: true,
            verificationToken: null,
            verificationTokenExpiry: null,
        });

        const savedUser = await userRepository.save(user);

        logger.info('User created and automatically verified', {
            userId: savedUser.id,
            email: savedUser.email,
        });

        delete (savedUser as any).password;

        return savedUser;
    }

    static async update(id: number, data: Partial<User>): Promise<User> {
        const user = await userRepository.findOne({ where: { id } });

        if (!user) {
            throw new NotFoundError('User', id);
        }

        if (data.email && data.email !== user.email) {
            const existing = await userRepository.findOne({
                where: { email: data.email }
            });

            if (existing) {
                throw new ConflictError('A user with this email already exists');
            }
        }

        const { role, password, ...safeData } = data;

        Object.assign(user, safeData);
        await userRepository.save(user);

        return this.findById(id);
    }

    static async changeRole(
        id: number,
        role: 'admin' | 'user'
    ): Promise<User> {
        const user = await userRepository.findOne({
            where: { id }
        });

        if (!user) {
            throw new NotFoundError('User', id);
        }

        user.role = role;
        await userRepository.save(user);

        return this.findById(id);
    }

    static async delete(id: number): Promise<void> {
        const user = await userRepository.findOne({ where: { id } });

        if (!user) {
            throw new NotFoundError('User', id);
        }

        await userRepository.remove(user);
    }
}
