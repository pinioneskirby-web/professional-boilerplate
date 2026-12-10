
import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateTasksTable1796577000000
    implements MigrationInterface {

    name = 'CreateTasksTable1796577000000';

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE tasks (
                id INT NOT NULL AUTO_INCREMENT,
                title VARCHAR(150) NOT NULL,
                description TEXT NULL,
                status VARCHAR(20) NOT NULL DEFAULT 'pending',
                priority VARCHAR(20) NOT NULL DEFAULT 'medium',
                isDisabled TINYINT(1) NOT NULL DEFAULT 0,
                userId INT NOT NULL,
                createdAt DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
                updatedAt DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6)
                    ON UPDATE CURRENT_TIMESTAMP(6),
                INDEX IDX_tasks_userId (userId),
                PRIMARY KEY (id),
                CONSTRAINT FK_tasks_user
                    FOREIGN KEY (userId)
                    REFERENCES users(id)
                    ON DELETE CASCADE
            ) ENGINE=InnoDB
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE tasks`);
    }
}
