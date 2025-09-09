const calculatorContainer = document.querySelector('#calculator-container');
const createKeyboard = (wrapper) => {
    
    const operators = document.createElement('div');
    operators.setAttribute('class', 'operators');

    for(let i = 0; i < 10; i++){
        const key = document.createElement('button');
        key.textContent = i;
        operators.appendChild(key);

        if(i == 0) {
            const decimal = document.createElement('button');
            decimal.textContent = '.';
            const clear = document.createElement('button');
            clear.textContent = 'C';
            operators.append(decimal, clear);
        }

    }
    
    wrapper.appendChild(operators);
}

createKeyboard(calculatorContainer);

