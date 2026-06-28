import express from 'express';
import cors from 'cors';
import passwordRoutes from './routes/login.routes.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import limiter from './middleware/rateLimit.js';

const app = express();

app.use(limiter);

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Логирование запросов
if (process.env.NODE_ENV === 'development') {
    app.use((req, res, next) => {
        console.log(`${req.method} ${req.url}`);
        next();
    });
}

// Маршруты
app.use('/login', passwordRoutes);

// Обработка ошибок
app.use(notFoundHandler);
app.use(errorHandler);

export default app;