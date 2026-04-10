const { v4: uuidv4 } = require('uuid');
const storage = require('../utils/storage');

exports.getTasks = async (req, res) => {
    const tasks = await storage.load();
    res.json(tasks);
};

exports.addTask = async (req, res) => {
    const { title } = req.body;
    
    if (!title?.trim()) {
        return res.status(400).json({ error: 'Task title cannot be empty' });
    }

    const tasks = await storage.load();
    const newTask = {
        id: uuidv4(),
        title: title.trim(),
        completed: false,
        createdAt: new Date()
    };

    tasks.push(newTask);
    const success = await storage.save(tasks);

    if (!success) {
        return res.status(500).json({ error: 'Failed to save task' });
    }

    res.status(201).json(newTask);
};

exports.updateTask = async (req, res) => {
    const { id } = req.params;
    const { completed, title } = req.body;

    const tasks = await storage.load();
    const idx = tasks.findIndex(t => t.id === id);

    if (idx === -1) {
        return res.status(404).json({ error: 'We couldn\'t find that task' });
    }

    if (typeof completed === 'boolean') tasks[idx].completed = completed;
    if (title) tasks[idx].title = title.trim();

    await storage.save(tasks);
    res.json(tasks[idx]);
};

exports.deleteTask = async (req, res) => {
    const { id } = req.params;
    let tasks = await storage.load();
    
    const filtered = tasks.filter(t => t.id !== id);

    if (filtered.length === tasks.length) {
        return res.status(404).json({ error: 'Task not found' });
    }

    await storage.save(filtered);
    res.status(204).end();
};
