import { useState } from 'react';
import { Button, Card, Input } from '../../components/ui';
import { SubjectFilterBar } from '../../features/tasks/SubjectFilterBar';
import { KanbanColumn } from '../../features/tasks/KanbanColumn';
import { useTasks } from '../../hooks';
import styles from './KanbanPage.module.css';

const COLUMN_DEFS = [
  { key: 'planned', title: 'Заплановано' },
  { key: 'in_progress', title: 'У роботі' },
  { key: 'review', title: 'На перевірці' },
  { key: 'done', title: 'Здано' },
];

export function KanbanPage() {
  const { tasks, addTask, updateTaskStatus, deleteTask } = useTasks();
  const [selectedSubject, setSelectedSubject] = useState('Усі предмети');
  const [showForm, setShowForm] = useState(false);

  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('Веб-технології');
  const [daysLeft, setDaysLeft] = useState('3');
  const [points, setPoints] = useState('10');

  const filteredTasks =
    selectedSubject === 'Усі предмети'
      ? tasks
      : tasks.filter((t) => t.subject === selectedSubject);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    await addTask({ title, subject, daysLeft: Number(daysLeft), points: Number(points) });
    setTitle('');
    setShowForm(false);
  };

  return (
    <div className={styles.page}>
      <header className={styles.topbar}>
        <div>
          <h1 className={styles.title}>Дошка завдань та лабораторних робіт</h1>
          <p className={styles.subtitle}>
            Інтерактивне Kanban-управління дедлайнами з перерахунком Smart Priority Score
          </p>
        </div>
        <div className={styles.actions}>
          <Button variant="primary" onClick={() => setShowForm((v) => !v)}>
            {showForm ? 'Закрити форму' : '+ Додати роботу'}
          </Button>
        </div>
      </header>

      {showForm && (
        <Card>
          <form
            onSubmit={handleCreate}
            style={{ display: 'grid', gridTemplateColumns: '2fr 1.2fr 0.7fr 0.7fr auto', gap: 12, alignItems: 'end' }}
          >
            <Input
              id="new-task-title"
              label="Назва лабораторної / завдання"
              placeholder="Напр.: Лаб №7 Express REST API"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label htmlFor="new-task-subject" style={{ fontSize: '0.8125rem', fontWeight: 600 }}>
                Дисципліна
              </label>
              <select
                id="new-task-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                style={{
                  padding: '10px 12px',
                  borderRadius: 8,
                  border: '1px solid #cbd5e1',
                  background: '#f8fafc',
                }}
              >
                <option value="Веб-технології">Веб-технології</option>
                <option value="Програмування (C)">Програмування (C)</option>
                <option value="Бази даних">Бази даних</option>
                <option value="Вища математика">Вища математика</option>
              </select>
            </div>
            <Input
              id="new-task-days"
              type="number"
              label="Днів до здачі"
              value={daysLeft}
              onChange={(e) => setDaysLeft(e.target.value)}
            />
            <Input
              id="new-task-points"
              type="number"
              label="Бали"
              value={points}
              onChange={(e) => setPoints(e.target.value)}
            />
            <Button type="submit" variant="primary">
              Зберегти
            </Button>
          </form>
        </Card>
      )}

      <SubjectFilterBar
        selected={selectedSubject}
        onSelect={setSelectedSubject}
        totalCount={tasks.length}
      />

      <div className={styles.board}>
        {COLUMN_DEFS.map((col) => (
          <KanbanColumn
            key={col.key}
            title={col.title}
            tasks={filteredTasks.filter((t) => t.status === col.key)}
            onMove={updateTaskStatus}
            onDelete={deleteTask}
          />
        ))}
      </div>
    </div>
  );
}
