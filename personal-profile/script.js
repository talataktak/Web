const nameInput = document.getElementById('nameInput');
const greetBtn = document.getElementById('greetBtn');
const clearBtn = document.getElementById('clearBtn');
const output = document.getElementById('output');
const clickCountSpan = document.getElementById('clickCount');
const lastAction = document.getElementById('lastAction');
const yearSpan = document.getElementById('year');

let clickCount = 0;
let bgToggled = false;



function setYear() {
  if (yearSpan) yearSpan.innerText = new Date().getFullYear();
}

function updateClickCount() {
  clickCount += 1;
  clickCountSpan.innerText = `Clicked ${clickCount} ${clickCount === 1 ? 'time' : 'times'}`;
}

function showMessage(msg, type = 'greeting') {
  output.innerText = msg;
  output.className = 'output ' + (type === 'error' ? 'error' : 'greeting');
}

function clearMessage() {
  output.innerText = '';
  output.className = 'output';
}

function toggleBackground() {
  bgToggled = !bgToggled;
  document.body.classList.toggle('alt-bg', bgToggled);
}

function greet() {
  const name = nameInput.value.trim();
  if (!name) {
    showMessage('Please enter your name before saying hello.', 'error');
    lastAction.innerText = 'Validation failed';
    greetBtn.innerText = 'Say Hello';
    return;
  }

  showMessage(`Hello ${name}!`);
  lastAction.innerText = `Greeted ${name}`;
  greetBtn.innerText = `Hello ${name}`; 
  toggleBackground(); 
}


greetBtn.addEventListener('click', () => {
  updateClickCount(); 
  greetBtn.disabled = true; 
  greetBtn.innerText = 'Saying hi...'; 
  setTimeout(() => {
    greet();
    greetBtn.disabled = false;
  }, 220);
});

clearBtn.addEventListener('click', () => {
  nameInput.value = '';
  clearMessage();
  lastAction.innerText = 'Cleared input';
});


nameInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    greetBtn.click();
  }
});


nameInput.addEventListener('focus', () => lastAction.innerText = 'Input focused');
nameInput.addEventListener('blur', () => lastAction.innerText = 'Input blurred');

setYear();
