function validatePassword(password) {
    // Проверяем длину пароля
    if (password.length < 8) {
        return [false, "Пароль слишком короткий"];
    }

    let hasDigit = false;
    let hasUpper = false;

    // Проверяем символы пароля
    for (let i = 0; i < password.length; i++) {
        if (password[i] >= "0" && password[i] <= "9") {
            hasDigit = true;
        }

        if (password[i] >= "A" && password[i] <= "Z") {
            hasUpper = true;
        }
    }

    if (!hasDigit) {
        return [false, "Нет цифры"];
    }

    if (!hasUpper) {
        return [false, "Нет заглавной буквы"];
    }

    return [true, "Пароль подходит"];
}

// Проверка работы функции
console.log(validatePassword("Abc12345"));
console.log(validatePassword("abc12345"));
console.log(validatePassword("Abcdefgh"));
console.log(validatePassword("Ab1"));