const numberButtons = document.querySelectorAll('[data-number')
const operationButtons = document.querySelectorAll('[data-operation]');
const equalsButton = document.querySelector('[data-equals]');
const deleteButton = document.querySelector('[data-delete]');
const allClearButton = document.querySelector('[data-all-clear]');
const previousOperandandTextElement = document.querySelector('[data-previous-operand]');
const currentOperandandTextElement = document.querySelector('[data-current-operand');

let currentOperand = '';
let previousOperand = '';
let operation = undefined;

function clear() {
  currentOperand = '';
  previousOperand = '';
  operation = undefined;
}

function deleteNumber(){
  currentOperand = currentOperand.toString().slice(0,-1);
}

function appendNumber(number){
  if(number === '.' && currentOperand.includes('.')) return;
  currentOperand = currentOperand.toString() + number.toString();
}

function chooseOperation(op){
  if(currentOperand === '') return;
  if(previousOperand !== ''){
    compute();
  }
  operation = op;
  previousOperand = currentOperand;
  currentOperand = '';
}

function compute(){
  let computation;
  const prev = parseFloat(previousOperand);
  const current = parseFloat(currentOperand);
  if(isNaN(prev) || isNaN(current)) return;

  switch(operation){
    case '+':
      computation = prev + current;
      break;
    case '-':
      computation = prev - current;
      break;
    case '*':
      computation = prev * current;
      break;
    case '÷':
      computation = prev / current;
      break;
    default:
      return;  
  }
  currentOperand = computation;
  operation = undefined;
  previousOperand = '';
}

function updateDisplay(){
  currentOperandandTextElement.textContent = currentOperand;
  if(operation != null){
    previousOperandandTextElement.textContent = `${previousOperand}${operation}`;
  }
  else{
    previousOperandandTextElement.textContent = '';
  }
}

numberButtons.forEach(button => {
  button.addEventListener('click', () => {
    appendNumber(button.textContent);
    updateDisplay();
  });
});

operationButtons.forEach(button => {
  button.addEventListener('click', () => {
    chooseOperation(button.textContent);
    updateDisplay();
  });
});

equalsButton.addEventListener('click',()=>{
  compute();
  updateDisplay();
});

allClearButton.addEventListener('click',()=>{
  deleteNumber();
  updateDisplay();
})

