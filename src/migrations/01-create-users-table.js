import { query } from '../config/database.js';

export const up = async () => {
    console.log('Запуск миграции: создание таблицы users...');
    
    await query(`
        CREATE TABLE IF NOT EXISTS users (
            id SERIAL PRIMARY KEY,
            username VARCHAR(50) UNIQUE NOT NULL,
            password VARCHAR(255) NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
    `);
    
    // Для быстрого поиска по username
    await query(`
        CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);
    `);
    
    console.log('Таблица users создана');
};

export const down = async () => {
    console.log('Откат миграции...');
    await query('DROP TABLE IF EXISTS users;');
    console.log('Таблица users удалена');
};