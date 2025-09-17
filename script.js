let calculator = {
    inputA: '0',
    inputB: '',
    previousResult: '',
    operator: '',
    activeInput: 'inputA'
}

const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => a / b || 'ERROR!';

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
}

const handleNumberClick = (e) => {
    const key = e.type == 'click' ? e.target.textContent : e.key;
    (calculator[calculator.activeInput] != '0' && calculator.inputA != calculator.previousResult) ?
        calculator[calculator.activeInput] += key :
        [calculator[calculator.activeInput], previousResult] = [key, ''];
    refresh();
}

const handleDecimalClick = () => {
    const activeInputValue = calculator[calculator.activeInput].split('');
    if(!activeInputValue.includes('.')) {
        calculator[calculator.activeInput] += '.';
        refresh();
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
    const key = e.type == 'click' ? e.target.textContent : e.key;
    calculator.operator = key;
    calculator.activeInput = 'inputB';
    calculator.previousResult = '';
    refresh();
}

const handleClearClick = () => {
    updateDisplay();
    Object.assign(calculator, { inputA: '0', inputB: '', operator: '', activeInput: 'inputA', previousResult: ''});
}

const handleBackspaceClick = () => {
    if(calculator[calculator.activeInput] && calculator[calculator.activeInput] != '0') {
        calculator[calculator.activeInput] = calculator[calculator.activeInput].slice(0, -1) || '0';
        refresh();
    }
        
}


const updateDisplay = function (a = '0', b = '', operator = '') {
    const display = document.querySelector('.calculator-display');
    const newDisplay = (a || a == 0) ? `${a} ${operator} ${b}` : '0'
    display.value = newDisplay;
}

const refresh = () => {
    updateDisplay(calculator.inputA, calculator.inputB, calculator.operator);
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

    const bottomRow = document.createElement('div');
    bottomRow.setAttribute('class', 'bottom-row');

    const result = document.createElement('button');
    result.textContent = '=';
    result.setAttribute('class', 'result');

    const backspace = document.createElement('button');
    backspace.textContent = '<-';
    backspace.setAttribute('class', 'backspace');

    bottomRow.append(result, backspace);

    wrapper.append(
        display,
        createOperators(),
        createOperations(),
        bottomRow
    );
}

const calculatorContainer = document.querySelector('#calculator-container');
createKeyboard(calculatorContainer);

calculatorContainer.addEventListener('click', function (e) {
    const key = e.target.textContent;

    if(!isFinite(calculator.previousResult) || key == 'C') {
        return handleClearClick();
    }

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
        case '.':
            return handleDecimalClick();
        case '<-':
            return handleBackspaceClick();
    }
});

document.addEventListener('keydown', (e) => {
  const keyPressed = e.key;
    console.log(keyPressed);
    if(!isFinite(calculator.previousResult) || keyPressed    == 'Delete') {
        return handleClearClick();
    }

    if (!isNaN(keyPressed)) {
        return handleNumberClick(e);
    }

    switch (keyPressed) {
        case '+':
        case '-':
        case '*':
        case '/':
            return handleOperatorClick(e);
        case 'Enter':
            return handleResultClick();
        case '.':
            return handleDecimalClick();
        case 'Backspace':
            return handleBackspaceClick();
    }
  console.log('Key pressed:', e.key);
});    

