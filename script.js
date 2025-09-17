let calculator = {
    inputA: '',
    inputB: '',
    previousResult: '',
    operator: '',
    activeInput: 'inputA'
}

const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => a / b;

const operate = function (operator, inputA, inputB) {
    const [a, b] = [parseFloat(inputA), parseFloat(inputB)]

    switch (operator) {
        case '+':
            return add(a, b);
        case '-':
            return subtract(a, b);
        case '*':
            return multiply(a, b);
        case '/':
            return divide(a, b);
    }
}

const finilizeOperation = () => {
    calculator.previousResult = '' + operate(calculator.operator, calculator.inputA, calculator.inputB);
    updateDisplay(calculator.previousResult);
    Object.assign(calculator, { inputA: calculator.previousResult, inputB: '', operator: '', activeInput: 'inputA' });
    console.log(calculator);
}

const handleNumberClick = (e) => {
    (calculator[calculator.activeInput] && calculator.inputA != calculator.previousResult) ?
        calculator[calculator.activeInput] += e.target.textContent :
        [calculator[calculator.activeInput], previousResult] = [e.target.textContent, ''];
    updateDisplay(calculator.inputA, calculator.inputB, calculator.operator);
}

const handleDecimalClick = () => {
    const activeInputValue = calculator[calculator.activeInput].split('');
    if(!activeInputValue.includes('.')) {
        calculator[calculator.activeInput] ? 
        calculator[calculator.activeInput] += '.' : 
        calculator[calculator.activeInput] = '0.';
    }
}

const handleResultClick = () => {
    if (calculator.inputA && calculator.inputB && calculator.operator) {
        finilizeOperation();
    }
    else if (calculator.inputA && !calculator.inputB && calculator.operator) {
        calculator.inputB = calculator.inputA;
        finilizeOperation();
    }
}

const handleOperatorClick = (e) => {
    const key = e.target.textContent;
    calculator.operator = key;
    calculator.activeInput = 'inputB';
    updateDisplay(calculator.inputA, calculator.inputB, calculator.operator);
}

const handleClearClick = () => {
    updateDisplay('0');
    Object.assign(calculator, { inputA: '', inputB: '', operator: '', activeInput: 'inputA' });
}


const updateDisplay = function (a = '', b = '', operator = '') {
    const display = document.querySelector('.calculator-display');
    const newDisplay = (a || a == 0) ? `${a} ${operator} ${b}` : '0'
    display.value = newDisplay;
}

const createKeyboard = (wrapper) => {

    const createOperators = () => {
        const operators = document.createElement('div');
        operators.setAttribute('class', 'operators');

        for (let i = 0; i < 10; i++) {
            const key = document.createElement('button');
            key.textContent = i;
            operators.appendChild(key);

            if (i == 0) {
                const decimal = document.createElement('button');
                decimal.textContent = '.';
                const clear = document.createElement('button');
                clear.textContent = 'C';
                operators.append(decimal, clear);
            }

        }

        return operators;
    }

    const createOperations = () => {
        const operations = document.createElement('div');
        operations.setAttribute('class', 'operations');

        const add = document.createElement('button');
        add.textContent = '+';

        const subtract = document.createElement('button');
        subtract.textContent = '-';

        const multiply = document.createElement('button');
        multiply.textContent = '*';

        const divide = document.createElement('button');
        divide.textContent = '/';

        operations.append(add, subtract, multiply, divide);

        return operations;
    }

    const display = document.createElement('input');
    display.value = '0';
    display.setAttribute('class', 'calculator-display');
    display.setAttribute('readonly', 'readonly')

    const result = document.createElement('button');
    result.textContent = '=';
    result.setAttribute('class', 'result');

    wrapper.append(
        display,
        createOperators(),
        createOperations(),
        result);
}

const calculatorContainer = document.querySelector('#calculator-container');
createKeyboard(calculatorContainer);

calculatorContainer.addEventListener('click', function (e) {
    const key = e.target.textContent;

    if (!isNaN(key)) {
        return handleNumberClick(e);
    }

    switch (key) {
        case '+':
        case '-':
        case '*':
        case '/':
            return handleOperatorClick(e);

        case '=':
            return handleResultClick();

        case 'C':
            return handleClearClick();
        case '.':
            return handleDecimalClick();
    }
});

