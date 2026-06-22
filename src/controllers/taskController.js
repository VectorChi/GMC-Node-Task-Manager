const Task = require('../models/Task');
const AppError = require('../utils/AppError');
const catchAsync = require('../utils/catchAsync');

exports.createTask = catchAsync(async (req, res, next) => {
  const { title, description, status, priority, dueDate } = req.body;

  if (!title) return next(new AppError('Task title is required', 400));

  const task = await Task.create({
    title,
    description,
    status,
    priority,
    dueDate,
    owner: req.user._id,
  });

  res.status(201).json({ status: 'success', data: { task } });
});

exports.getTasks = catchAsync(async (req, res) => {
  const { status, priority, sort = '-createdAt', page = 1, limit = 20 } = req.query;
  const filter = { owner: req.user._id };

  if (status) filter.status = status;
  if (priority) filter.priority = priority;

  const skip = (Number(page) - 1) * Number(limit);

  const [tasks, total] = await Promise.all([
    Task.find(filter).sort(sort).skip(skip).limit(Number(limit)),
    Task.countDocuments(filter),
  ]);

  res.status(200).json({
    status: 'success',
    results: tasks.length,
    total,
    data: { tasks },
  });
});

exports.getTask = catchAsync(async (req, res, next) => {
  const task = await Task.findOne({ _id: req.params.id, owner: req.user._id });

  if (!task) return next(new AppError('Task not found', 404));

  res.status(200).json({ status: 'success', data: { task } });
});

exports.updateTask = catchAsync(async (req, res, next) => {
  const { title, description, status, priority, dueDate } = req.body;

  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, owner: req.user._id },
    { title, description, status, priority, dueDate },
    { new: true, runValidators: true }
  );

  if (!task) return next(new AppError('Task not found', 404));

  res.status(200).json({ status: 'success', data: { task } });
});

exports.deleteTask = catchAsync(async (req, res, next) => {
  const task = await Task.findOneAndDelete({ _id: req.params.id, owner: req.user._id });

  if (!task) return next(new AppError('Task not found', 404));

  res.status(204).json({ status: 'success', data: null });
});
