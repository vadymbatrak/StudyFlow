import { useCallback, useEffect, useState } from 'react';
import { apiRequest } from '../services/api';
import {
  INITIAL_ANNOUNCEMENTS,
  INITIAL_NOTES,
  INITIAL_PROJECTS,
} from '../services/mockData';
import { getSubjectTone } from '../utils/priorityScore';

const NOTES_KEY = 'studyflow_notes_v1';
const PROJECTS_KEY = 'studyflow_projects_v1';

const STATUS_CYCLE = [
  { status: 'У процесі (80%)', tone: 'blue' },
  { status: "На рев'ю", tone: 'amber' },
  { status: 'Готово', tone: 'green' },
];

export function useGroupHub() {
  const [notes, setNotes] = useState(() => {
    try {
      const saved = localStorage.getItem(NOTES_KEY);
      return saved ? JSON.parse(saved) : INITIAL_NOTES;
    } catch {
      return INITIAL_NOTES;
    }
  });

  const [projects, setProjects] = useState(() => {
    try {
      const saved = localStorage.getItem(PROJECTS_KEY);
      return saved ? JSON.parse(saved) : INITIAL_PROJECTS;
    } catch {
      return INITIAL_PROJECTS;
    }
  });

  const [announcements, setAnnouncements] = useState(INITIAL_ANNOUNCEMENTS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    let active = true;
    async function loadGroupData() {
      try {
        const data = await apiRequest('/group');
        if (active && data) {
          if (Array.isArray(data.notes)) setNotes(data.notes);
          if (Array.isArray(data.projects)) setProjects(data.projects);
          if (Array.isArray(data.announcements)) setAnnouncements(data.announcements);
        }
      } catch {
        // Fallback на локальні дані
      } finally {
        if (active) setLoading(false);
      }
    }
    loadGroupData();
    return () => {
      active = false;
    };
  }, []);

  const addNote = useCallback(async ({ title, subject, format = 'PDF', author = 'Студент' }) => {
    const newNote = {
      id: `n-${Date.now()}`,
      tag: `${subject} • ${format}`,
      tone: getSubjectTone(subject),
      title: title.trim(),
      author,
      rating: '5.0',
      votes: 1,
    };

    try {
      const created = await apiRequest('/group/notes', {
        method: 'POST',
        body: JSON.stringify(newNote),
      });
      setNotes((prev) => [created, ...prev]);
      return created;
    } catch {
      setNotes((prev) => [newNote, ...prev]);
      return newNote;
    }
  }, []);

  const cycleProjectStatus = useCallback(async (projectId) => {
    let updatedItem = null;
    setProjects((prev) =>
      prev.map((item) => {
        if (item.id !== projectId) return item;
        const currentIdx = STATUS_CYCLE.findIndex((s) => s.status === item.status);
        const next = STATUS_CYCLE[(currentIdx + 1) % STATUS_CYCLE.length];
        updatedItem = { ...item, ...next };
        return updatedItem;
      })
    );

    if (updatedItem) {
      try {
        await apiRequest(`/group/projects/${projectId}`, {
          method: 'PATCH',
          body: JSON.stringify({ status: updatedItem.status, tone: updatedItem.tone }),
        });
      } catch {
        // Збережено локально
      }
    }
  }, []);

  return {
    notes,
    projects,
    announcements,
    loading,
    addNote,
    cycleProjectStatus,
  };
}
