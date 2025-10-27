const display = document.getElementById('display');
const historyList = document.getElementById('historyList');
const modeToggle = document.getElementById('modeToggle');
const modeText = document.getElementById('modeText');

// 🔹 Display Function
function appendValue(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = '';
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    const result = eval(display.value);
    addHistory(display.value + ' = ' + result);
    display.value = result;
  } catch {
    display.value = 'Error';
  }
}

//   History 
function addHistory(entry) {
  const li = document.createElement('li');
  li.textContent = entry;
  historyList.prepend(li);
}

// 🔹 Keyboard Control
document.addEventListener('keydown', (event) => {
  const key = event.key;
  if (!isNaN(key) || "+-*/.%".includes(key)) {
    appendValue(key);
  } else if (key === 'Enter') {
    calculate();
  } else if (key === 'Backspace') {
    deleteLast();
  } else if (key === 'Escape') {
    clearDisplay();
  }
});

// 🔹 Mode Switch (Dark / Light)
modeToggle.addEventListener('change', () => {
  document.body.classList.toggle('light');
  modeText.textContent = document.body.classList.contains('light')
    ? 'Light Mode ☀️'
    : 'Dark Mode 🌙';
});
