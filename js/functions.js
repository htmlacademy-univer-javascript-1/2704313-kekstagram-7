const checkStringLength = (string, maxLength) => string.length <= maxLength;

const isPalindrome = (string) => {
  const normalizedString = string.toLowerCase().replace(/\s/g, '');
  const reversedString = normalizedString.split('').reverse().join('');

  return normalizedString === reversedString;
};

const extractNumber = (value) => {
  const string = String(value);
  let result = '';

  for (let i = 0; i < string.length; i++) {
    if (string[i] >= '0' && string[i] <= '9') {
      result += string[i];
    }
  }

  return Number.parseInt(result, 10);
};

// Проверка функций
if (
  !checkStringLength('проверяемая строка', 20) ||
  !checkStringLength('проверяемая строка', 18) ||
  checkStringLength('проверяемая строка', 10)
) {
  throw new Error('Ошибка проверки длины строки');
}

if (
  !isPalindrome('топот') ||
  !isPalindrome('ДовОд') ||
  isPalindrome('Кекс') ||
  !isPalindrome('Лёша на полке клопа нашёл ')
) {
  throw new Error('Ошибка проверки палиндрома');
}

if (
  extractNumber('2023 год') !== 2023 ||
  extractNumber('ECMAScript 2022') !== 2022 ||
  extractNumber('1 кефир, 0.5 батона') !== 105 ||
  extractNumber('агент 007') !== 7 ||
  !Number.isNaN(extractNumber('а я томат')) ||
  extractNumber(-1) !== 1 ||
  extractNumber(1.5) !== 15
) {
  throw new Error('Ошибка извлечения числа');
}
