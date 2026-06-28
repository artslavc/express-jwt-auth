import app from './app.js';
import { config } from './config/constants.js';
import { query } from './config/database.js';
import { up as runMigrations } from './migrations/01-create-users-table.js';

const { port, env } = config;

const startServer = async () => {
    try {
        await query('SELECT NOW()');
        console.log('База данных подключена');

        await query(`
            CREATE TABLE IF NOT EXISTS migrations (
                id SERIAL PRIMARY KEY,
                name VARCHAR(255) NOT NULL UNIQUE,
                executed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);

        const result = await query(
            'SELECT * FROM migrations WHERE name = $1',
            ['01-create-users-table']
        );

        if (result.rows.length === 0) {
            await runMigrations();
            
            await query(
                'INSERT INTO migrations (name) VALUES ($1)',
                ['01-create-users-table']
            );
            console.log('Миграция выполнена и записана в журнал');
        } else {
            console.log('Миграция уже была выполнена ранее');
        }

        app.listen(port, () => {
            console.log(`Сервер запущен на http://localhost:${port}`);
            console.log(`Режим: ${env}`);
        });
    } catch (error) {
        console.error('Ошибка запуска сервера:', error.message);
        process.exit(1);
    }
};

startServer();