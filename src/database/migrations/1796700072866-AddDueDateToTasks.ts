import { MigrationInterface, QueryRunner, TableColumn } from "typeorm";

export class AddDueDateToTasks1796700072866 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.addColumn(
            "tasks",
            new TableColumn({
                name: "dueDate",
                type: "date",
                isNullable: true
            })
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropColumn("tasks", "dueDate");
    }

}