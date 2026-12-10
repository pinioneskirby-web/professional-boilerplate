
import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    ManyToOne,
    JoinColumn,
    Index
} from 'typeorm';

import { User } from './User';

@Entity('tasks')
@Index(['userId'])
export class Task {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ length: 150 })
    title!: string;

    @Column({ type: 'text', nullable: true })
    description!: string | null;

    @Column({ type: 'date', nullable: true })
    dueDate!: Date | null;

    @Column({
        type: 'varchar',
        length: 20,
        default: 'pending'
    })
    status!: 'pending' | 'done';

    @Column({
        type: 'varchar',
        length: 20,
        default: 'medium'
    })
    priority!: 'high' | 'medium' | 'low';

    @Column({ default: false })
    isDisabled!: boolean;

    @Column()
    userId!: number;

    @ManyToOne(() => User, {
        nullable: false,
        onDelete: 'CASCADE'
    })
    @JoinColumn({ name: 'userId' })
    user!: User;

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;
}
