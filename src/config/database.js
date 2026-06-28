import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    max: 20, // макс. кол-во клиентов в 1 пуле
    idleTimeoutMillis: 30000,
});

export const query = async (text, params) => {
    const start = Date.now();
    const result = await pool.query(text, params);
    const duration = Date.now() - start;
    
    // Медленные запросы (> 100ms)
    if (duration > 100) {
        console.log(`Медленный запрос (${duration}ms):`, text);
    }
    
    return result;
};

export const getClient = async () => {
    return await pool.connect();
};

// Проверка подключения
export const testConnection = async () => {
    try {
        await pool.query('SELECT NOW()');
        console.log('База данных подключена!');
        return true;
    } catch (error) {
        console.error('Ошибка подключения к БД:', error.message);
        return false;
    }
};

export default pool;