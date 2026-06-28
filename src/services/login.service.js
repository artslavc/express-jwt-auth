import jwt from 'jsonwebtoken';
import { User } from '../models/user.model.js';
import { config } from '../config/constants.js';

export class LoginService {
    static async verifyLogin(username, password) {
        if (!username || !password) {
            return {
                success: false,
                statusCode: 400,
                error: 'Логин и пароль обязательны'
            };
        }

        const user = await User.findByCredentials(username, password);

        if (!user) {
            return {
                success: false,
                statusCode: 401,
                error: 'Неверный логин или пароль'
            };
        }

        const token = jwt.sign(
            { 
                id: user.id, 
                username: user.username
            },
            config.jwtSecret,
            { expiresIn: config.jwtExpiresIn }
        );

        return {
            success: true,
            statusCode: 200,
            token: token,
            user: {
                id: user.id,
                username: user.username,
            }
        };
    }
}