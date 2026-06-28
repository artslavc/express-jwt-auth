import { LoginService } from '../services/login.service.js';
import { JWTLoginService } from '../services/JWT.login.service.js';

export const AuthController = {
    login: async (req, res, next) => {
        try {
            const { username, password, token } = req.body || {};

            if (token) {
                const result = await JWTLoginService.jwtLogin(token);

                if (result.success) {
                    return res.status(200).json({
                        user: result.user
                    });
                } else {
                    return res.status(result.statusCode).json({
                        error: result.error
                    });
                }
            }

            if (!username || !password) {
                return res.status(400).json({
                    success: false,
                    error: 'Логин и пароль обязательны'
                });
            }

            const result = await LoginService.verifyLogin(username, password);

            if (result.success) {
                return res.status(200).json({
                    token: result.token,
                });
            } else {
                return res.status(result.statusCode || 401).json({
                    error: result.error || 'Неверный логин или пароль'
                });
            }
        } catch (error) {
            next(error);
        }
    }
};