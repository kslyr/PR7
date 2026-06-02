const list = document.getElementById('todo-list');
const itemCountSpan = document.getElementById('item-count');
const uncheckedCountSpan = document.getElementById('unchecked-count');

// 1. Завантаження даних з LocalStorage або створення початкового масиву (Завдання 3)
let todos = JSON.parse(localStorage.getItem('todos')) || [
  { id: 1, text: 'Вивчити HTML', checked: true },
  { id: 2, text: 'Вивчити CSS', checked: true },
  { id: 3, text: 'Вивчити JavaScript', checked: false }
];

// 2. Функція оновлення лічильників та збереження стану (Крок 6, Завдання 3)
function updateCounter() {
  const totalCount = todos.length;
  const uncheckedCount = todos.filter(todo => !todo.checked).length;

  itemCountSpan.textContent = totalCount;
  uncheckedCountSpan.textContent = uncheckedCount;

  // Зберігаємо оновлений масив у пам'ять браузера
  localStorage.setItem('todos', JSON.stringify(todos));
}

// 3. Функція динамічного відмальовування списку справ у DOM (Крок 4, 5)
function render() {
  list.innerHTML = ''; // Очищаємо список перед перерендером

  todos.forEach(todo => {
    const li = document.createElement('li');
    li.className = 'list-group-item';

    // Створюємо чекбокс
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'form-check-input me-2';
    checkbox.id = `todo-${todo.id}`;
    checkbox.checked = todo.checked;
    checkbox.addEventListener('change', () => checkTodo(todo.id));

    // Створюємо текстову мітку
    const label = document.createElement('label');
    label.htmlFor = `todo-${todo.id}`;

    const span = document.createElement('span');
    span.textContent = todo.text;
    if (todo.checked) {
      span.className = 'text-success text-decoration-line-through';
    }
    label.appendChild(span);

    // Створюємо кнопку видалення
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn btn-danger btn-sm float-end';
    deleteBtn.textContent = 'delete';
    deleteBtn.addEventListener('click', () => deleteTodo(todo.id));

    // Збираємо елемент списку докупи
    li.appendChild(checkbox);
    li.appendChild(label);
    li.appendChild(deleteBtn);

    list.appendChild(li);
  });
}

// 4. Функція створення нової справи через діалогове вікно prompt (Крок 3)
function newTodo() {
  const todoText = prompt('Введіть назву нової справи:');
  
  if (todoText && todoText.trim() !== '') {
    const newTodoItem = {
      id: Date.now(), // Унікальний ID на основі поточної позначки часу
      text: todoText.trim(),
      checked: false
    };
    
    todos.push(newTodoItem);
    render();
    updateCounter();
  }
}

// 5. Функція перемикання стану справи (Крок 8)
function checkTodo(id) {
  todos = todos.map(todo => {
    if (todo.id === id) {
      return { ...todo, checked: !todo.checked };
    }
    return todo;
  });
  render();
  updateCounter();
}

// 6. Функція видалення справи з масиву (Крок 7)
function deleteTodo(id) {
  todos = todos.filter(todo => todo.id !== id);
  render();
  updateCounter();
}

window.newTodo = newTodo;

// Первинний запуск програми під час завантаження сторінки
render();
updateCounter();