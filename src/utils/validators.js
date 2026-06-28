// Проверяет пустоту пароля
export const isValidPassword = (password) => {
    return password && password.length > 0;
};

// Проверяет соответствие пароля
export const isPasswordMatch = (inputPassword, validPassword) => {
    return inputPassword === validPassword;
};