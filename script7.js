const num1 = document.querySelector('#num1');
const num2 = document.querySelector('#num2');
const result = document.querySelector('#result');

function calculate(op) {
    const n1 = parseFloat(num1.value);
    const n2 = parseFloat(num2.value);

    if (isNaN(n1) || isNaN(n2)) {
        result.textContent = ":Please enter valid numbers.";
        return;
    }

    let res;
    switch (op) {
        case '+': res = n1 + n2; break;
        case '-': res = n1 - n2; break;
        case '*': res = n1 * n2; break;
        case '/': res = n2 !== 0 ? n1 / n2 : 'Cannot divide by zero'; break;
    }

    result.textContent = "Result: " + res;
}

document.querySelector('#add').addEventListener('click', () => calculate('+'));
document.querySelector('#subtract').addEventListener('click', () => calculate('-'));
document.querySelector('#multiply').addEventListener('click', () => calculate('*'));
document.querySelector('#divide').addEventListener('click', () => calculate('/'));