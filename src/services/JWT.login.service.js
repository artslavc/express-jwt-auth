import jwt from 'jsonwebtoken';
import { config } from '../config/constants.js';
import { User } from '../models/user.model.js';

export class JWTLoginService {
    static async jwtLogin(token) {
        if (!token) {
            return {
                success: false,
                statusCode: 400,
                error: 'Токен не передан'
            };
        }

        try {
            const decoded = jwt.verify(token, config.jwtSecret);
            
            if (!decoded || !decoded.id) {
                return {
                    success: false,
                    statusCode: 401,
                    error: 'Отсутствует ID пользователя'
                };
            }

            const user = await User.findById(decoded.id);
            
            if (!user) {
                return {
                    success: false,
                    statusCode: 401,
                    error: 'Пользователь не найден'
                };
            }

            return {
                success: true,
                statusCode: 200,
                user: {
                    id: user.id,
                    username: user.username,
                    role: user.role
                }
            };

        } catch (error) {
            if (error.name === 'JsonWebTokenError') {
                return {
                    success: false,
                    statusCode: 401,
                    error: 'Невалидный JWT токен'
                };
            }

            if (error.name === 'TokenExpiredError') {
                return {
                    success: false,
                    statusCode: 401,
                    error: 'JWT токен истек. Авторизуйтесь заново'
                };
            }

            console.error('JWT ошибка:', error);
            return {
                success: false,
                statusCode: 500,
                error: 'Ошибка проверки токена'
            };
        }
    }
}