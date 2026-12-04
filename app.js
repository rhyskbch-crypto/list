
const STORAGE_KEY = "rys_todo_items_v1";

const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const counter = document.getElementById("task-counter");
const clearCompletedBtn = document.getElementById("clear-completed");
const filterButtons = document.querySelectorAll(".filter-btn");

let todos = [];

try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
  todos = Array.isArray(saved) ? saved : [];
} catch {
  todos = [];
}

let currentFilter = "all";

function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function updateCounter() {
  if (!counter) return;

  const remaining = todos.filter(todo => !todo.completed).length;
  counter.textContent = `${remaining} ${remaining === 1 ? "task" : "tasks"} remaining`;
}

function renderTodos() {
  if (!list) return;

  list.innerHTML = "";
  updateCounter();

  const visibleTodos = todos.filter(todo => {
    if (currentFilter === "active") return !todo.completed;
    if (currentFilter === "completed") return todo.completed;
    return true;
  });

  if (visibleTodos.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty-state";

    empty.textContent = currentFilter === "all"
      ? "No tasks yet. Add your first task!"
      : `No ${currentFilter} tasks right now.`;

    list.appendChild(empty);
    return;
  }

  visibleTodos.forEach(todo => {
    const li = document.createElement("li");
    li.className = `todo-item ${todo.completed ? "completed" : ""}`;

    const label = document.createElement("label");
    label.className = "todo-left";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    checkbox.setAttribute("aria-label", `Complete ${todo.text}`);

    checkbox.addEventListener("change", () => {
      todo.completed = checkbox.checked;
      saveTodos();
      renderTodos();
    });

    const span = document.createElement("span");
    span.className = "todo-text";
    span.textContent = todo.text;

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";
    deleteBtn.setAttribute("aria-label", `Delete ${todo.text}`);

    deleteBtn.addEventListener("click", () => {
      todos = todos.filter(item => item.id !== todo.id);
      saveTodos();
      renderTodos();
    });

    label.append(checkbox, span);
    li.append(label, deleteBtn);
    list.appendChild(li);
  });
}

if (form && input && list) {
  form.addEventListener("submit", event => {
    event.preventDefault();

    const text = input.value.trim();

    if (!text) return;

    todos.unshift({
      id: `${Date.now()}-${Math.random()}`,
      text,
      completed: false
    });

    saveTodos();
    renderTodos();

    input.value = "";
    input.focus();
  });

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      currentFilter = button.dataset.filter;

      filterButtons.forEach(btn => {
        const active = btn === button;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-pressed", String(active));
      });

      renderTodos();
    });
  });

  if (clearCompletedBtn) {
    clearCompletedBtn.addEventListener("click", () => {
      todos = todos.filter(todo => !todo.completed);
      saveTodos();
      renderTodos();
    });
  }

  renderTodos();
}

const contactForm = document.getElementById("contact-form");
const statusText = document.getElementById("form-status");

if (contactForm && statusText) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    statusText.className = "form-status";

    if (!name || !email || !message) {
      statusText.textContent = "Please complete all required fields.";
      statusText.classList.add("error");
      return;
    }

    statusText.textContent =
      `Thank you, ${name}! Your message has been received.`;

    statusText.classList.add("success");
    contactForm.reset();
  });

  contactForm.addEventListener("reset", () => {
    statusText.textContent = "";
    statusText.className = "form-status";
  });
}
