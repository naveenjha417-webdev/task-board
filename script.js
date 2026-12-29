
const starterTasks = [
  {
    id: 1,
    title: "Complete React Mini Project",
    description: "Finish the remaining components.",
    date: "2026-12-27",
    status: "To Do",
    priority: "High"
  },
  {
    id: 2,
    title: "Prepare for SSC Exam",
    description: "Revise the weekly study targets.",
    date: "2026-12-28",
    status: "To Do",
    priority: "Medium"
  },
  {
    id: 3,
    title: "Learn Tailwind CSS",
    description: "Practice utility classes.",
    date: "2026-12-29",
    status: "To Do",
    priority: "Low"
  },
  {
    id: 4,
    title: "Build a Modern Portfolio Website",
    description: "Improve the home page layout.",
    date: "2026-12-26",
    status: "In Progress",
    priority: "High"
  },
  {
    id: 5,
    title: "Start DSA Practice",
    description: "Solve beginner array problems.",
    date: "2026-12-30",
    status: "In Progress",
    priority: "Medium"
  },
  {
    id: 6,
    title: "Create TaskBoard UI",
    description: "Build the first dashboard version.",
    date: "2026-12-24",
    status: "Completed",
    priority: "Medium"
  }
];

let tasks = starterTasks.map(task => ({ ...task }));
let currentFilter = "All";

const byId = id => document.getElementById(id);

const lists = {
  "To Do": byId("todoList"),
  "In Progress": byId("progressList"),
  "Completed": byId("doneList")
};

function formatDate(date) {
  if (!date) return "No due date";

  return new Date(date + "T00:00:00")
    .toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
}

function renderTasks() {

  Object.values(lists).forEach(list => {
    list.innerHTML = "";
  });

  const search = byId("searchInput").value
    .toLowerCase()
    .trim();

  const visible = tasks.filter(task =>
    (currentFilter === "All" ||
      task.status === currentFilter) &&
    (
      task.title.toLowerCase().includes(search) ||
      task.description.toLowerCase().includes(search)
    )
  );

  visible.forEach(task => {

    const card = document.createElement("article");
    card.className = "task";

    const title = document.createElement("h3");
    title.textContent = task.title;

    const meta = document.createElement("div");
    meta.className = "task-meta";

    const date = document.createElement("span");
    date.textContent = "▢ " + formatDate(task.date);

    const priority = document.createElement("span");
    priority.className = "priority";
    priority.textContent = task.priority;

    meta.append(date, priority);

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const statusButton = document.createElement("button");

    statusButton.textContent =
      task.status === "To Do"
        ? "Start →"
        : task.status === "In Progress"
        ? "Complete ✓"
        : "Reopen ↺";

    statusButton.addEventListener("click", () => {

      task.status =
        task.status === "To Do"
          ? "In Progress"
          : task.status === "In Progress"
          ? "Completed"
          : "To Do";

      renderTasks();
    });

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", () => {

      tasks = tasks.filter(item => item.id !== task.id);

      renderTasks();
    });

    actions.append(statusButton, deleteButton);

    card.append(title, meta, actions);

    lists[task.status].append(card);
  });

  Object.entries(lists).forEach(([status, list]) => {

    if (!list.children.length) {
      list.innerHTML =
        '<p class="empty">No tasks here yet</p>';
    }
  });

  const total = tasks.length;

  const todo = tasks.filter(
    t => t.status === "To Do"
  ).length;

  const progress = tasks.filter(
    t => t.status === "In Progress"
  ).length;

  const done = tasks.filter(
    t => t.status === "Completed"
  ).length;

  const percent = total
    ? Math.round(done / total * 100)
    : 0;

  byId("todoCount").textContent = todo;
  byId("progressCount").textContent = progress;
  byId("doneCount").textContent = done;

  byId("todoStat").textContent = todo;
  byId("progressStat").textContent = progress;
  byId("doneStat").textContent = done;

  byId("totalStat").textContent = total;
  byId("completedMini").textContent = done;
  byId("pendingMini").textContent = todo;
  byId("progressMini").textContent = progress;

  byId("progressPercent").textContent = percent + "%";

  byId("progressRing").style.background =
    `conic-gradient(
      var(--cyan) 0 ${percent}%,
      rgba(255,255,255,.12) ${percent}% 100%
    )`;
}

// Open and Close Modal

const backdrop = byId("modalBackdrop");

function openModal() {
  backdrop.classList.add("show");
  byId("taskTitle").focus();
}

function closeModal() {
  backdrop.classList.remove("show");
  byId("taskForm").reset();
}

byId("openModal").addEventListener("click", openModal);

document.querySelectorAll("[data-open]").forEach(button => {
  button.addEventListener("click", openModal);
});

byId("closeModal").addEventListener("click", closeModal);
byId("cancelModal").addEventListener("click", closeModal);

backdrop.addEventListener("click", event => {
  if (event.target === backdrop) {
    closeModal();
  }
});

// Add New Task

byId("taskForm").addEventListener("submit", event => {

  event.preventDefault();

  tasks.unshift({
    id: Date.now(),
    title: byId("taskTitle").value.trim(),
    description: byId("taskDescription").value.trim(),
    date: byId("taskDate").value,
    status: byId("taskStatus").value,
    priority: byId("taskPriority").value
  });

  closeModal();

  currentFilter = "All";

  document.querySelectorAll(".filter").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.filter === "All"
    );
  });

  renderTasks();
});

// Filter Tasks

document.querySelectorAll(".filter").forEach(button => {

  button.addEventListener("click", () => {

    currentFilter = button.dataset.filter;

    document.querySelectorAll(".filter").forEach(item => {
      item.classList.toggle("active", item === button);
    });

    renderTasks();
  });
});

// Search Tasks

byId("searchInput").addEventListener("input", renderTasks);

// Clear Completed Tasks

byId("clearDone").addEventListener("click", () => {

  tasks = tasks.filter(
    task => task.status !== "Completed"
  );

  renderTasks();
});

// Theme Button

byId("themeButton").addEventListener("click", () => {

  document.body.classList.toggle("light-mode");

  const light = document.body.classList.contains("light-mode");

  document.body.style.background = light
    ? "linear-gradient(135deg, #dceaff, #e9e1ff)"
    : "linear-gradient(135deg, #050817, #0b1230, #080b20)";

  document.body.style.color = light
    ? "#172044"
    : "var(--text)";
});

// Initial Render

renderTasks();
