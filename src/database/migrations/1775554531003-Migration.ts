import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1775554531003 implements MigrationInterface {
    name = 'Migration1775554531003'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`authors\` DROP COLUMN \`name\``);
        await queryRunner.query(`ALTER TABLE \`authors\` ADD \`first_name\` varchar(100) NOT NULL AFTER \`id\``);
        await queryRunner.query(`ALTER TABLE \`authors\` ADD \`last_name\` varchar(100) NOT NULL AFTER \`first_name\``);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`authors\` DROP COLUMN \`last_name\``);
        await queryRunner.query(`ALTER TABLE \`authors\` DROP COLUMN \`first_name\``);
        await queryRunner.query(`ALTER TABLE \`authors\` ADD \`name\` varchar(100) NOT NULL`);
    }

}
