// Валидация email
export const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
};

// Показ ошибки
export const showError = (element, message) => {
    element.style.borderColor = 'red';

    let errorElement = element.parentNode.querySelector('.error-message');

    if (!errorElement) {
        errorElement = document.createElement('div');
        errorElement.className = 'error-message';
        element.parentNode.appendChild(errorElement);
    }

    errorElement.textContent = message;
};

// Очистка ошибок
export const clearErrors = (element) => {
    element.style.borderColor = '';

    const errorElement = element.parentNode.querySelector('.error-message');
    if (errorElement) {
        errorElement.remove();
    }
};