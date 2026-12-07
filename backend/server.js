const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

let tasks = [];
let nextId = 1;

function taskValidation(req,res,next){
  const { title, description, priority } = req.body|| {};

  if (typeof title !== 'string' || !title.trim()){
    return res.status(400).json({ error: 'Title is required' });
  }
  if (typeof description !== 'string'){
    return res.status(400).json({ error: 'Description must be a text' });
  }
  if (!['low', 'medium', 'high'].includes(priority)) {
    return res.status(400).json({ error: 'Invalid priority' });
  }
  next();
}

function findTask(req,res,next){
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ error: 'Invalid task ID' });
  }
  const task = tasks.find(t => t.id === id);
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }
  req.task = task;
next();
}



app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});
app.post("/api/tasks", taskValidation, (req, res) => {
  const { title, description, priority } = req.body;
  const task = { id: nextId++, title: title.trim(), description: description.trim(), completed: false, createdAt: new Date(), priority };
  tasks.push(task);
  res.status(201).json(task); 
});
app.put("/api/tasks/:id", findTask, taskValidation, (req, res) => {
  const {title, description, priority} = req.body;
  req.task.title = title.trim();
  req.task.description = description.trim();
  req.task.priority = priority;
  res.json(req.task);
});

app.delete("/api/tasks/:id", findTask, (req, res) => {
  tasks = tasks.filter(task => task.id !== req.task.id);
  res.status(204).send();
});
app.patch("/api/tasks/:id/toggle", findTask, (req, res) => {
  req.task.completed = !req.task.completed;
  res.json(req.task);
});
app.use((req, res) => {
  res.status(404).json({ error: 'Invalid routing' });
});
app.use ((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON' });
  }
  console.error(err);
  res.status(500).json({ error: 'Something is wrong' });
});


app.listen(4000, () => {console.log('Server is running on port 4000');});