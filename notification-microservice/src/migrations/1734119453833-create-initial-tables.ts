import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateInitialTables1734119453833 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                first_name VARCHAR(255) NOT NULL,
                last_name VARCHAR(255) NOT NULL,
                email VARCHAR(255) UNIQUE NOT NULL,
                document_type VARCHAR(50) NOT NULL,
                document_number VARCHAR(50) UNIQUE NOT NULL,
                phone_number VARCHAR(50) NOT NULL,
                email_verified BOOLEAN DEFAULT false,
                document_verified BOOLEAN DEFAULT false,
                phone_verified BOOLEAN DEFAULT false,
                is_active BOOLEAN DEFAULT false,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            );
        `);

        await queryRunner.query(`
            CREATE TABLE sessions (
                id INT AUTO_INCREMENT PRIMARY KEY,
                user_id INT NOT NULL,
                ip_address VARCHAR(255) NOT NULL,
                user_agent VARCHAR(255) NOT NULL,
                session_token TEXT NOT NULL,
                is_active BOOLEAN DEFAULT true,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                CONSTRAINT fk_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
            );
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE IF EXISTS sessions;`);
        await queryRunner.query(`DROP TABLE IF EXISTS users;`);
    }
}
