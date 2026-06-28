export const errorHandler = (err, req, res, next) => {
    console.error('Ошибка:', err.stack);
    
    res.status(500).json({
        error: 'Внутренняя ошибка сервера'
    });
};

export const notFoundHandler = (req, res) => {
    res.status(404).json({
        error: 'Маршрут не найден'
    });
};