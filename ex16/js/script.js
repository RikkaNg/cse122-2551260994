"use strict";

const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoListEl = document.getElementById("todo-list");
const todoCounterEl = document.getElementById("todo-counter");

let todos = [
    { id: 1, text: "Đọc chương HTML5 cơ bản", done: true },
    { id: 2, text: "Làm bài tập CSS Grid", done: false },
    { id: 3, text: "Quay video OBS nộp bài", done: false }
];

let nextId = 4;

/**
 * Tạo phần tử <li> cho một công việc bằng DOM API (an toàn XSS).
 * @param {{ id: number, text: string, done: boolean }} todo
 * @returns {HTMLLIElement}
 */
function createTodoItem(todo) {
    const li = document.createElement("li");
    li.className = todo.done ? "todo-item done" : "todo-item";

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = "todo-toggle";
    toggleBtn.dataset.action = "toggle";
    toggleBtn.dataset.id = String(todo.id);
    toggleBtn.setAttribute("aria-pressed", String(todo.done));

    const checkBox = document.createElement("span");
    checkBox.className = "check-box";
    checkBox.setAttribute("aria-hidden", "true");

    const textSpan = document.createElement("span");
    textSpan.className = "todo-text";
    textSpan.textContent = todo.text;

    toggleBtn.append(checkBox, textSpan);

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn-delete";
    deleteBtn.dataset.action = "delete";
    deleteBtn.dataset.id = String(todo.id);
    deleteBtn.setAttribute("aria-label", `Xoá công việc: ${todo.text}`);
    deleteBtn.textContent = "Xoá";

    li.append(toggleBtn, deleteBtn);
    return li;
}

/**
 * Kết xuất toàn bộ danh sách công việc và cập nhật bộ đếm việc chưa hoàn thành.
 */
function renderTodos() {
    const fragment = document.createDocumentFragment();

    if (todos.length === 0) {
        const emptyLi = document.createElement("li");
        emptyLi.className = "todo-empty";
        emptyLi.textContent = "Chưa có công việc nào.";
        fragment.appendChild(emptyLi);
    } else {
        todos.forEach((todo) => {
            fragment.appendChild(createTodoItem(todo));
        });
    }

    todoListEl.replaceChildren(fragment);

    const remainingCount = todos.reduce((count, todo) => count + (todo.done ? 0 : 1), 0);
    todoCounterEl.textContent = `Còn ${remainingCount} việc chưa hoàn thành`;
}

/**
 * Thêm một công việc mới vào danh sách.
 * @param {string} rawText
 */
function addTodo(rawText) {
    const text = rawText.trim();
    if (!text) {
        return;
    }

    todos.push({ id: nextId, text, done: false });
    nextId += 1;
    renderTodos();
}

/**
 * Bật/tắt trạng thái hoàn thành của công việc theo id.
 * @param {number} id
 */
function toggleTodo(id) {
    const target = todos.find((todo) => todo.id === id);
    if (!target) {
        return;
    }

    target.done = !target.done;
    renderTodos();
}

/**
 * Xóa công việc khỏi danh sách theo id.
 * @param {number} id
 */
function deleteTodo(id) {
    todos = todos.filter((todo) => todo.id !== id);
    renderTodos();
}

todoForm.addEventListener("submit", (event) => {
    event.preventDefault();
    addTodo(todoInput.value);
    todoInput.value = "";
    todoInput.focus();
});

todoListEl.addEventListener("click", (event) => {
    const actionBtn = event.target.closest("button[data-action]");
    if (!actionBtn) {
        return;
    }

    const id = Number.parseInt(actionBtn.dataset.id, 10);
    if (Number.isNaN(id)) {
        return;
    }

    if (actionBtn.dataset.action === "toggle") {
        toggleTodo(id);
    } else if (actionBtn.dataset.action === "delete") {
        deleteTodo(id);
    }
});

renderTodos();
