import { useCallback, useEffect, useMemo, useState } from 'react';
import { apiRequest } from '../services/api';
import { INITIAL_TASKS } from '../services/mockData';
import {
  calculatePriorityScore,
  getPriorityMeta,
  getSubjectTone,
} from '../utils/priorityScore';

const STORAGE_KEY = 'studyflow_tasks_v1';

function loadLocalTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : INITIAL_TASKS;
  } catch {
    return INITIAL_TASKS;
  }
}

export function useTasks() {
  const [tasks, setTasks] = useState(loadLocalTasks);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await apiRequest('/tasks');
      if (Array.isArray(data)) {
        setTasks(data);
      }
    } catch {
      // Fallback на локальний стан, поки бекенд (Лаб №7) не запущено
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const addTask = useCallback(async (newTaskInput) => {
    const payload = {
      id: `t-${Date.now()}`,
      subject: newTaskInput.subject || 'Веб-технології',
      title: newTaskInput.title.trim(),
      description: newTaskInput.description?.trim() || 'Нова навчальна робота',
      daysLeft: Number(newTaskInput.daysLeft ?? 3),
      deadline:
        Number(newTaskInput.daysLeft) <= 1
          ? 'Завтра, 23:59'
          : `Через ${Number(newTaskInput.daysLeft)} дн.`,
      points: Number(newTaskInput.points ?? 10),
      status: newTaskInput.status || 'planned',
    };

    try {
      const created = await apiRequest('/tasks', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      setTasks((prev) => [created, ...prev]);
      return created;
    } catch {
      setTasks((prev) => [payload, ...prev]);
      return payload;
    }
  }, []);

  const updateTaskStatus = useCallback(async (taskId, nextStatus) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status: nextStatus } : t))
    );
    try {
      await apiRequest(`/tasks/${taskId}`, {
        method: 'PATCH',
        body: JSON.stringify({ status: nextStatus }),
      });
    } catch {
      // Збережено локально
    }
  }, []);

  const deleteTask = useCallback(async (taskId) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
    try {
      await apiRequest(`/tasks/${taskId}`, { method: 'DELETE' });
    } catch {
      // Видалено локально
    }
  }, []);

  const enrichedTasks = useMemo(
    () =>
      tasks.map((task) => {
        const score = calculatePriorityScore(task.daysLeft, task.points);
        const priority = getPriorityMeta(score);
        return {
          ...task,
          tone: getSubjectTone(task.subject),
          priorityScore: score,
          priorityLabel: priority.label,
          priorityTone: priority.tone,
        };
      }),
    [tasks]
  );

  const stats = useMemo(() => {
    const total = enrichedTasks.length;
    const done = enrichedTasks.filter((t) => t.status === 'done').length;
    const active = enrichedTasks.filter((t) => t.status !== 'done').length;
    const urgent = enrichedTasks.filter(
      (t) => t.status !== 'done' && t.daysLeft <= 3
    ).length;
    const completionPercent = total ? Math.round((done / total) * 100) : 0;

    return { total, done, active, urgent, completionPercent };
  }, [enrichedTasks]);

  return {
    tasks: enrichedTasks,
    stats,
    loading,
    error,
    fetchTasks,
    addTask,
    updateTaskStatus,
    deleteTask,
  };
}
