// Form validation
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');

function validateEmail(email) {
  // Simple email regex
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  let valid = true;

  // Clear previous errors
  nameError.textContent = '';
  emailError.textContent = '';

  if (!nameInput.value.trim()) {
    nameError.textContent = 'Required';
    valid = false;
  }

  if (!emailInput.value.trim()) {
    emailError.textContent = 'Required';
    valid = false;
  } else if (!validateEmail(emailInput.value.trim())) {
    emailError.textContent = 'Invalid email format';
    valid = false;
  }

  if (valid) {
    alert('Form submitted successfully!');
    contactForm.reset();
  }
});

// To-Do List Functionality
const newTaskForm = document.getElementById('new-task-form');
const newTaskInput = document.getElementById('new-task-input');
const taskList = document.getElementById('task-list');

newTaskForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const taskText = newTaskInput.value.trim();
  if (!taskText) return;

  // Create task item
  const li = document.createElement('li');
  li.textContent = taskText;

  // Create remove button
  const removeBtn = document.createElement('button');
  removeBtn.textContent = 'Remove';
  removeBtn.addEventListener('click', () => {
    taskList.removeChild(li);
  });

  li.appendChild(removeBtn);
  taskList.appendChild(li);

  newTaskInput.value = '';
});
