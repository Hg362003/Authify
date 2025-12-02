import React, { useEffect, useState } from 'react';
import { fetchTasks, createTask, updateTask, deleteTask, logout } from '../services/api';
import { FiLogOut } from 'react-icons/fi';

function TaskForm({ onCreate }) {
  const [title, setTitle] = useState('');
  const submit = async e => {
    e.preventDefault();
    if (!title.trim()) return;
    await onCreate({ title: title.trim() });
    setTitle('');
  };
  return (
    <form onSubmit={submit} className="flex gap-3">
      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="New task title"
        className="flex-1 px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-200"
      />
      <button className="btn bg-indigo-600 text-white border-transparent hover:bg-indigo-700">Create</button>
    </form>
  );
}

function TaskCard({ task, onToggle, onDelete }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-start justify-between gap-4">
      <div>
        <h4 className="font-semibold text-lg">{task.title}</h4>
        <p className="text-sm text-gray-500 mt-1">{task.description || ''}</p>
        <div className="text-xs text-gray-400 mt-2">Status: <span className="font-medium text-gray-700">{task.status}</span></div>
      </div>

      <div className="flex gap-2 items-center">
        <button onClick={() => onToggle(task)} className="btn border-gray-200 hover:bg-gray-50">
          {task.status === 'DONE' ? 'Mark TODO' : 'Mark DONE'}
        </button>
        <button onClick={() => onDelete(task)} className="btn border-red-200 text-red-700 hover:bg-red-50">
          Delete
        </button>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchTasks();
      setTasks(res.tasks || []);
    } catch (err) {
      setError(err.message || 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function handleCreate(payload) {
    try {
      const res = await createTask(payload);
      setTasks(prev => [res.task, ...prev]);
    } catch (err) {
      alert(err.message || 'Create failed');
    }
  }

  async function handleToggleDone(task) {
    try {
      const newStatus = task.status === 'DONE' ? 'TODO' : 'DONE';
      const res = await updateTask(task.id, { status: newStatus });
      setTasks(prev => prev.map(t => (t.id === task.id ? res.task : t)));
    } catch (err) {
      alert(err.message || 'Update failed');
    }
  }

  async function handleDelete(task) {
    if (!confirm('Delete this task?')) return;
    try {
      await deleteTask(task.id);
      setTasks(prev => prev.filter(t => t.id !== task.id));
    } catch (err) {
      alert(err.message || 'Delete failed');
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">Dashboard</h2>
        <div className="flex items-center gap-3">
          <button onClick={() => { logout(); location.href = '/login'; }} className="btn border-gray-200">
            <FiLogOut /> Logout
          </button>
        </div>
      </div>

      <div className="mb-6">
        <TaskForm onCreate={handleCreate} />
      </div>

      {loading && <div className="text-gray-500">Loading...</div>}
      {error && <div className="text-red-600">{error}</div>}

      <div className="space-y-4">
        {tasks.map(task => <TaskCard key={task.id} task={task} onToggle={handleToggleDone} onDelete={handleDelete} />)}
        {tasks.length === 0 && !loading && <div className="text-gray-400">No tasks yet — create one above.</div>}
      </div>
    </div>
  );
}
