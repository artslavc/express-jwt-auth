import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
    windowMs: 60 * 1000,
    max: 100, // Максимум 100 запросов в минуту
    message: 'Вы превысили лимит в 100 запросов в минуту!',
    standardHeaders: true,
    legacyHeaders: false,
});

export default limiter;