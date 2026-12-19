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

function readTasks() {
  const storedValue = localStorage.getItem(STORAGE_NAME);

  if (storedValue === null) {
    return items;
  }

  try {
    const parsedTasks = JSON.parse(storedValue);

    if (
      !Array.isArray(parsedTasks) ||
      !parsedTasks.every(
        (item) => typeof item === 'string' && item.trim()
      )
    ) {
      return items;
    }

    return parsedTasks;
  } catch (error) {
    return items;
  }
}

items = readTasks().map((text) => ({ text }));

function storeTasks() {
  const tasks = items.map((item) => item.text);
  localStorage.setItem(STORAGE_NAME, JSON.stringify(tasks));
}

function createItem(item) {
  const template = document.getElementById('to-do__item-template');
  const clone = template.content.querySelector('.to-do__item').cloneNode(true);
  const textElement = clone.querySelector('.to-do__item-text');
  const deleteButton = clone.querySelector('.to-do__item-button_type_delete');
  const duplicateButton = clone.querySelector('.to-do__item-button_type_duplicate');
  const editButton = clone.querySelector('.to-do__item-button_type_edit');

  textElement.textContent = item.text;

  let previousText = item.text;

  deleteButton.addEventListener('click', function () {
    const index = items.indexOf(item);
    items.splice(index, 1);
    clone.remove();
    storeTasks();
  });

  duplicateButton.addEventListener('click', function () {
    const newItem = { text: item.text };
    items.unshift(newItem);
    listElement.prepend(createItem(newItem));
    storeTasks();
  });

  editButton.addEventListener('click', function () {
    previousText = item.text;
    textElement.setAttribute('contenteditable', 'true');
    textElement.focus();
  });

  textElement.addEventListener('blur', function () {
    textElement.setAttribute('contenteditable', 'false');

    const newText = textElement.textContent.trim();

    if (!newText) {
      textElement.textContent = previousText;
      return;
    }

    textElement.textContent = newText;
    item.text = newText;
    storeTasks();
  });

  return clone;
}

items.forEach(function (item) {
  listElement.append(createItem(item));
});

formElement.addEventListener('submit', function (event) {
  event.preventDefault();

  const text = inputElement.value.trim();

  if (!text) {
    return;
  }

  const newItem = { text };
  items.unshift(newItem);
  listElement.prepend(createItem(newItem));

  inputElement.value = '';
  storeTasks();
});
