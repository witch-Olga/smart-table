import {createComparison, defaultRules} from "../lib/compare.js";

// @todo: #4.3 — настроить компаратор
const compare = createComparison(defaultRules);

export function initFiltering(elements, indexes) {
    // @todo: #4.1 — заполнить выпадающие списки опциями
    Object.keys(indexes)                                    // Получаем ключи из объекта
      .forEach((elementName) => {                        // Перебираем по именам
        elements[elementName].append(                    // в каждый элемент добавляем опции
            ...Object.values(indexes[elementName])        // формируем массив имён, значений опций
                .map(name => {                        // используйте name как значение и текстовое содержимое
                    const option = document.createElement('option');   // @todo: создать и вернуть тег опции
                    option.value = name;
                    option.textContent = name;
                    return option;
                })
        )
     })

    return (data, state, action) => {
        // @todo: #4.2 — обработать очистку поля
        if (action && action.name === 'clear') {
            const fieldName = action.getAttribute('data-field');
            const parent = action.parentElement;

            if (parent && fieldName) {
                // Ищем input внутри родителя по data-name, соответствующему data-field кнопки
                const input = parent.querySelector(`[data-name="${fieldName}"]`);
                
                // Если не нашли по селектору, берем первый input в родителе (страховка)
                if (!input) {
                    const inputs = parent.querySelectorAll('input');
                    if (inputs.length > 0) input = inputs[0];
                }

                if (input) {
                    input.value = ''; // Очищаем поле
                    // Важно: мы НЕ меняем объект state здесь.
                    // Функция collectState() в main.js позже сама прочитает пустой value из DOM.
                }
            }
        }
        // @todo: #4.5 — отфильтровать данные используя компаратор
        return data.filter(row => compare(row, state));
    }
}