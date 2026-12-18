let items = [
  'Сделать проектную работу',
  'Полить цветы',
  'Пройти туториал по Реакту',
  'Сделать фронт для своего проекта',
  'Прогуляться по улице в солнечный день',
  'Помыть посуду',
];

const STORAGE_NAME = 'todo-tasks';

const listElement = document.querySelector('.to-do__list');
const formElement = document.querySelector('.to-do__form');
const inputElement = document.querySelector('.to-do__input');

function collectTasksFromPage() {
  const textNodes = listElement.querySelectorAll('.to-do__item-text');
  const tasks = [];
  for (const node of textNodes) {
    tasks.push(node.textContent);
  }
  return tasks;
}

function storeTasks(tasks) {
  localStorage.setItem(STORAGE_NAME, JSON.stringify(tasks));
}

function readTasks() {
  const storedValue = localStorage.getItem(STORAGE_NAME);
  if (!storedValue) {
    return items;
  }
  try {
    return JSON.parse(storedValue);
  } catch (error) {
    return items;
  }
}

function createItem(item) {
  const template = document.getElementById('to-do__item-template');
  const clone = template.content.querySelector('.to-do__item').cloneNode(true);
  const textElement = clone.querySelector('.to-do__item-text');
  const deleteButton = clone.querySelector('.to-do__item-button_type_delete');
  const duplicateButton = clone.querySelector('.to-do__item-button_type_duplicate');
  const editButton = clone.querySelector('.to-do__item-button_type_edit');

  textElement.textContent = item;

  let previousText = item;

  deleteButton.addEventListener('click', function () {
    clone.remove();
    const tasks = collectTasksFromPage();
    storeTasks(tasks);
  });

  duplicateButton.addEventListener('click', function () {
    const itemName = textElement.textContent;
    const newItem = createItem(itemName);
    listElement.prepend(newItem);
    const tasks = collectTasksFromPage();
    storeTasks(tasks);
  });

  editButton.addEventListener('click', function () {
    previousText = textElement.textContent;
    textElement.setAttribute('contenteditable', 'true');
    textElement.focus();
  });

  textElement.addEventListener('blur', function () {
    textElement.setAttribute('contenteditable', 'false');
    if (!textElement.textContent.trim()) {
      textElement.textContent = previousText;
    }
    const tasks = collectTasksFromPage();
    storeTasks(tasks);
  });

  return clone;
}

items = readTasks();

items.forEach(function (item) {
  listElement.append(createItem(item));
});

formElement.addEventListener('submit', function (event) {
  event.preventDefault();
  const item = inputElement.value.trim();
  if (!item) {
    return;
  }
  listElement.prepend(createItem(item));
  inputElement.value = '';
  items = collectTasksFromPage();
  storeTasks(items);
});
