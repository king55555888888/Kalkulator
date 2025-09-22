document.addEventListener('DOMContentLoaded', function() {

    const num1Input = document.getElementById('num1');
    const num2Input = document.getElementById('num2');
    const addButton = document.getElementById('add');
    const subtractButton = document.getElementById('subtract');
    const multiplyButton = document.getElementById('multiply');
    const divideButton = document.getElementById('divide');
    const resultElement = document.getElementById('result');
    
    addButton.addEventListener('click', function() {
        calculate('+');
    });
    
    subtractButton.addEventListener('click', function() {
        calculate('-');
    });
    
    multiplyButton.addEventListener('click', function() {
        calculate('*');
    });
    
    divideButton.addEventListener('click', function() {
        calculate('/');
    });
    
    
    function calculate(operator) {
        const num1 = parseFloat(num1Input.value);
        const num2 = parseFloat(num2Input.value);
        
        
        if (isNaN(num1) || isNaN(num2)) {
            resultElement.textContent = 'Input tidak valid. harap masukan angka yang benar!!';
            return;
        }
        
        let result;
        
        switch(operator) {
            case '+':
                result = num1 + num2;
                break;
            case '-':
                result = num1 - num2;
                break;
            case '*':
                result = num1 * num2;
                break;
            case '/':
               
                if (num2 === 0) {
                    resultElement.textContent = 'Tidak bisa dibagi 0';
                    return;
                }
                result = num1 / num2;
                break;
            default:
                result = 0;
        }
        
        
        if (Number.isInteger(result)) {
            resultElement.textContent = result;
        } else {
            resultElement.textContent = result.toFixed(2);
        }
    }
});