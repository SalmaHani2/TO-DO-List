const newTaskInput = document.getElementById('new-task');
const addTaskBtn = document.getElementById('add-task-btn');
const todoList = document.getElementById('todo-list');
const finishedList = document.getElementById('finished-list');

addTaskBtn.addEventListener('click', () => {
  const taskText = newTaskInput.value.trim();
  if (taskText) {
    addTask(taskText);
    newTaskInput.value = '';
  }
});

function addTask(text, isFinished = false) {
  const li = document.createElement('li');
  const span = document.createElement('span');
  span.textContent = text;
  span.contentEditable = false;

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = isFinished;

  const editBtn = document.createElement('button');
  editBtn.textContent = 'Edit';

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';

  const btnGroup = document.createElement('div');
  btnGroup.className = 'task-buttons';
  btnGroup.append(editBtn, deleteBtn);

  li.append(checkbox, span, btnGroup);

  
  if (isFinished) {
    finishedList.appendChild(li);
  } else {
    todoList.appendChild(li);
  }


  checkbox.addEventListener('change', () => {
    li.remove();
    addTask(span.textContent, checkbox.checked);
  });

  editBtn.addEventListener('click', () => {
    if (span.isContentEditable) {
      span.contentEditable = false;
      editBtn.textContent = 'Edit';
    } else {
      span.contentEditable = true;
      span.focus();
      editBtn.textContent = 'Save';
    }
  });

  deleteBtn.addEventListener('click', () => {
    li.remove();
  });
}
