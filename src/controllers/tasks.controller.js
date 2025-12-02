const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

/**
 * List tasks:
 * - ADMIN -> return all tasks
 * - USER  -> return only tasks where ownerId === req.user.id
 */
async function listTasks(req, res, next) {
  try {
    const { role, id: userId } = req.user;

    if (role === 'ADMIN') {
      const tasks = await prisma.task.findMany({
        include: { owner: { select: { id: true, name: true, email: true } } },
        orderBy: { createdAt: 'desc' }
      });
      return res.json({ tasks });
    }

    const tasks = await prisma.task.findMany({
      where: { ownerId: userId },
      include: { owner: { select: { id: true, name: true, email: true } } },
      orderBy: { createdAt: 'desc' }
    });
    return res.json({ tasks });
  } catch (err) {
    next(err);
  }
}

/**
 * Create task: ownerId is current user
 * Body: { title, description?, status? }
 */
async function createTask(req, res, next) {
  try {
    const { id: userId } = req.user;
    const { title, description, status } = req.body;

    if (!title || typeof title !== 'string' || title.trim().length < 3) {
      return res.status(400).json({ error: 'title_required_min_3_chars' });
    }

    const task = await prisma.task.create({
      data: {
        title: title.trim(),
        description: description ? description.trim() : null,
        status: status || 'TODO',
        owner: { connect: { id: userId } }
      },
      include: { owner: { select: { id: true, name: true, email: true } } }
    });

    return res.status(201).json({ task });
  } catch (err) {
    next(err);
  }
}

/**
 * Get single task: only owner or admin
 */
async function getTask(req, res, next) {
  try {
    const { id } = req.params;
    const { id: userId, role } = req.user;

    const task = await prisma.task.findUnique({
      where: { id },
      include: { owner: { select: { id: true, name: true, email: true } } }
    });
    if (!task) return res.status(404).json({ error: 'task_not_found' });

    if (role !== 'ADMIN' && task.ownerId !== userId) {
      return res.status(403).json({ error: 'forbidden' });
    }

    return res.json({ task });
  } catch (err) {
    next(err);
  }
}

/**
 * Update task: only owner or admin
 * Body: { title?, description?, status? }
 */
async function updateTask(req, res, next) {
  try {
    const { id } = req.params;
    const { id: userId, role } = req.user;
    const { title, description, status } = req.body;

    const task = await prisma.task.findUnique({ where: { id } });
    if (!task) return res.status(404).json({ error: 'task_not_found' });

    if (role !== 'ADMIN' && task.ownerId !== userId) {
      return res.status(403).json({ error: 'forbidden' });
    }

    const updates = {};
    if (title) updates.title = title.trim();
    if (description !== undefined) updates.description = description ? description.trim() : null;
    if (status) updates.status = status;

    const updated = await prisma.task.update({
      where: { id },
      data: updates,
      include: { owner: { select: { id: true, name: true, email: true } } }
    });

    return res.json({ task: updated });
  } catch (err) {
    next(err);
  }
}

/**
 * Delete task: only owner or admin
 */
async function deleteTask(req, res, next) {
  try {
    const { id } = req.params;
    const { id: userId, role } = req.user;

    const task = await prisma.task.findUnique({ where: { id } });
    if (!task) return res.status(404).json({ error: 'task_not_found' });

    if (role !== 'ADMIN' && task.ownerId !== userId) {
      return res.status(403).json({ error: 'forbidden' });
    }

    await prisma.task.delete({ where: { id } });
    return res.status(204).send();
  } catch (err) {
    next(err);
  }
}

/**
 * Admin-only: fetch all tasks (alternate to GET / which already supports admin)
 */
async function adminAllTasks(req, res, next) {
  try {
    const tasks = await prisma.task.findMany({ include: { owner: true } });
    return res.json({ tasks });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  listTasks,
  createTask,
  getTask,
  updateTask,
  deleteTask,
  adminAllTasks
};


