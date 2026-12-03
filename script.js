// 1. Grab your HTML elements
const form = document.getElementById('assignment-form');
const assignmentNameInput = document.getElementById('assignment-name');
const dueDateInput = document.getElementById('due-date');
const outputContainer = document.getElementById('task-output');

// 2. Listen for the form submission
form.addEventListener('submit', function(event) {
  // Stop the browser from refreshing the page
  event.preventDefault();

  // 3. Read the user's input values
  const assignmentName = assignmentNameInput.value.trim();
  const dueDate = dueDateInput.value;

  // Quick test in the browser console
  console.log('Assignment:', name, 'Due:', dueDate);
});