const countEl = document.getElementById('count');
const errorEl = document.getElementById('error');
const incBtn = document.getElementById('increment');
const decBtn = document.getElementById('decrement');
const clearBtn = document.getElementById('clear');

let count = 0;

// Update UI function
function updateUI() {
  countEl.textContent = count;

  // Show or hide Clear button
  if (count > 1) {
    clearBtn.style.display = 'inline-block';
  } else {
    clearBtn.style.display = 'none';
  }

  // Hide error if count > 0
  if (count > 0) {
    errorEl.style.display = 'none';
  }
}

// Increment
incBtn.addEventListener('click', () => {
  count++;
  updateUI();
});

// Decrement
decBtn.addEventListener('click', () => {
  if (count === 0) {
    errorEl.style.display = 'block';
  } else {
    count--;
    updateUI();
  }
});

// Clear
clearBtn.addEventListener('click', () => {
  count = 0;
  updateUI();
});
