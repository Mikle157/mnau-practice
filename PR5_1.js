const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Налаштування шаблонізатора Pug
app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));

// Обов'язковий middleware для парсингу JSON у тілі POST/PUT запитів
app.use(express.json());

// Імітація бази даних (масив задач) та лічильник ID
let tasks = [
  { id: 1, title: "Налаштувати репозиторій на GitHub", completed: true },
  { id: 2, title: "Реалізувати REST API маршрути в Express.js", completed: true },
  { id: 3, title: "Створити шаблони layout.pug та tasks.pug", completed: false },
  { id: 4, title: "Протестувати POST, PUT та DELETE у Postman", completed: false }
];

let nextId = 5;

// --- API маршрути (повертають JSON) ---

// GET /api/tasks — отримати весь список задач
app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

// POST /api/tasks — створити нову задачу
app.post("/api/tasks", (req, res) => {
  const { title } = req.body;

  if (!title || typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({ error: "Поле 'title' є обов'язковим" });
  }

  const newTask = {
    id: nextId++,
    title: title.trim(),
    completed: false
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

// PUT /api/tasks/:id — змінити статус completed на протилежний
app.put("/api/tasks/:id", (req, res) => {
  const taskId = Number(req.params.id);
  const task = tasks.find((t) => t.id === taskId);

  if (!task) {
    return res.status(404).json({ error: "Задачу не знайдено" });
  }

  task.completed = !task.completed;
  res.status(200).json(task);
});

// DELETE /api/tasks/:id — видалити задачу за ID
app.delete("/api/tasks/:id", (req, res) => {
  const taskId = Number(req.params.id);
  const initialLength = tasks.length;

  tasks = tasks.filter((t) => t.id !== taskId);

  if (tasks.length === initialLength) {
    return res.status(404).json({ error: "Задачу не знайдено" });
  }

  res.status(204).send();
});

// --- Візуальний інтерфейс (Pug) ---

// GET /tasks — рендер списку задач
app.get("/tasks", (req, res) => {
  res.render("tasks", {
    pageTitle: "Список справ (To-Do List)",
    tasks
  });
});

// Запуск сервера
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
