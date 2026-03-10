// Initialize the todos array
let todos = [];

// Check LocalStorage when the page loads
const storedTodos = localStorage.getItem('todos');

if (storedTodos) {
    // If data exists, parse it back into an array
    todos = JSON.parse(storedTodos);
} else {
    // Otherwise, use the default starter tasks
    todos = [
        { id: 1, title: "Learn JavaScript", isCompleted: false },
        { id: 2, title: "Build a To-Do App", isCompleted: true }
    ];
}

function displayTodos() {
  // Select the unordered list in the HTML
  const listElement = document.getElementById('todolist');

  // Clear the list so we don't see duplicates if the function is called multiple times
  listElement.innerHTML = '';

  // Loop through the todos array
  for (let i = 0; i < todos.length; i++) {
    const todo = todos[i];

    // Create the list item <li>
    const li = document.createElement('li');

    // Create a span for the title text
    const titleSpan = document.createElement('span');
    titleSpan.innerText = todo.title;

    // If completed, add the class to the li (and the CSS will catch the span)
    if (todo.isCompleted) {
        li.classList.add('completed');
    }
    
    li.appendChild(titleSpan);

    // Create the checkbox input
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = todo.isCompleted; // Sync checkbox state with data
    // Add the event listener for toggling
    checkbox.addEventListener('change', () => {
    toggleCompleteTodo(todo.id);
    });

    // Remove Button 
    const removeBtn = document.createElement('button');
    removeBtn.innerText = 'Remove';
    removeBtn.type = 'button';
    // Add the event listener for removing
    removeBtn.addEventListener('click', () => {
      removeTodo(todo.id);
    });

    // Append elements to the list item
    li.appendChild(titleSpan);
    li.appendChild(checkbox);
    li.appendChild(removeBtn);

    // Append the list item to the unordered list
    listElement.appendChild(li);
  }
}

function addTodo() {
  // Get a reference to the input element
  const inputElement = document.querySelector('.input-wrapper input');

  // Get the text value from the input
  const todoTitle = inputElement.value;

  // Prevent adding empty items
  if (todoTitle.trim() === '') {
    return;
  }

  // Create the new todo object
  const newTodo = {
    id: todos.length + 1,
    title: todoTitle,
    isCompleted: false
  };

  // Add the new object to the todos array
  todos.push(newTodo);
  saveToLocalStorage();

  // Clear the input field
  inputElement.value = '';

  // Call the display function to update the HTML
  displayTodos();
}

function toggleCompleteTodo(id) {
  // Loop through the todos array
  for (let i = 0; i < todos.length; i++) {
    
    // Check if the current todo matches the ID passed to the function
    if (todos[i].id === id) {
      
      // Toggle the isCompleted property (true becomes false, or false becomes true)
      todos[i].isCompleted = !todos[i].isCompleted;
      saveToLocalStorage();
      // Stop the loop once we find the item
      break;
    }
  }

  // Call displayTodos to update the UI
  displayTodos();
}

function removeTodo(id) {
  // Filter the array to keep only items that do NOT match the ID
  todos = todos.filter(item => item.id !== id);
  saveToLocalStorage();

  // Update the display
  displayTodos();
}

function saveToLocalStorage() {
    // Convert the array to a string and save it
    localStorage.setItem('todos', JSON.stringify(todos));
}

// Connect the function to the button in the HTML
document.getElementById('add-todo').addEventListener('click', addTodo);

// Call the function to render the initial list
displayTodos();