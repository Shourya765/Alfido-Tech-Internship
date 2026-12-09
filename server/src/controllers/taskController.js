const Task = require('../models/Task');

const httpError = (res, code, msg) => {
  res.status(code);
  return new Error(msg);
};

// GET /api/tasks?status=todo&search=abc&page=1&limit=10
exports.getTasks = async (req, res, next) => {
  try {
    const { status, priority, search } = req.query;
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(parseInt(req.query.limit) || 20, 100);

    const filter = { user: req.user._id };
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (search) filter.title = { $regex: search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };

    const [tasks, total] = await Promise.all([
      Task.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
      Task.countDocuments(filter),
    ]);
    res.json({ data: tasks, page, limit, total, pages: Math.ceil(total / limit) });
  } catch (e) { next(e); }
};

// GET /api/tasks/:id
exports.getTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
    if (!task) throw httpError(res, 404, 'Task not found');
    res.json(task);
  } catch (e) { next(e); }
};

// POST /api/tasks
exports.createTask = async (req, res, next) => {
  try {
    const { title, description, status, priority, dueDate } = req.body;
    const task = await Task.create({ title, description, status, priority, dueDate, user: req.user._id });
    res.status(201).json(task);
  } catch (e) { next(e); }
};

// PUT/PATCH /api/tasks/:id
exports.updateTask = async (req, res, next) => {
  try {
    const allowed = ['title', 'description', 'status', 'priority', 'dueDate'];
    const updates = Object.fromEntries(Object.entries(req.body).filter(([k]) => allowed.includes(k)));
    const task = await Task.findOneAndUpdate({ _id: req.params.id, user: req.user._id }, updates, {
      new: true,
      runValidators: true,
    });
    if (!task) throw httpError(res, 404, 'Task not found');
    res.json(task);
  } catch (e) { next(e); }
};

// DELETE /api/tasks/:id
exports.deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!task) throw httpError(res, 404, 'Task not found');
    res.json({ message: 'Task deleted', id: task._id });
  } catch (e) { next(e); }
};
