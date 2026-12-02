const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const progress = document.getElementById("progress");

let tasks = [];

function updateProgress() {
  const completed = tasks.filter(task => task.done).length;
  progress.textContent = `Completed: ${completed} / ${tasks.length}`;
}

function renderTasks() {
  list.replaceChildren();

  tasks.forEach((task, index) => {
    const item = document.createElement("li");
    if (task.done) item.classList.add("done");

    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;

    checkbox.addEventListener("change", () => {
      tasks[index].done = checkbox.checked;
      renderTasks();
    });

    const text = document.createElement("span");
    text.textContent = " " + task.text;

    label.append(checkbox, text);

    const remove = document.createElement("button");
    remove.textContent = "Delete";
    remove.style.float = "right";
    remove.addEventListener("click", () => {
      tasks.splice(index, 1);
      renderTasks();
    });

    item.append(label, remove);
    list.append(item);
  });

  updateProgress();
}

form.addEventListener("submit", event => {
  event.preventDefault();

  const text = input.value.trim();
  if (!text) return;

  tasks.push({ text, done: false });
  input.value = "";
  renderTasks();
});

renderTasks();