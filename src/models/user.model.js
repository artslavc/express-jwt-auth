import { query } from '../config/database.js';

export class User {
    // Поиск по ID
    static async findById(id) {
        const result = await query(
            'SELECT id, username FROM users WHERE id = $1',
            [id]
        );
        return result.rows[0] || null;
    }

    // Существует ли пользователь с таким логином и паролем
    static async findByCredentials(username, password) {
        const result = await query(
            'SELECT id, username FROM users WHERE username = $1 AND password = $2',
            [username, password]
        );
        return result.rows[0] || null;
    }

    // Ссуществует ли пользователь с таким логином
    static async existsByUsername(username) {
        const result = await query(
            'SELECT id FROM users WHERE username = $1',
            [username]
        );
        return result.rows.length > 0;
    }
}