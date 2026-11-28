import { useState } from 'react';
import { Button, Card, Input } from '../../components/ui';
import { NotesGrid } from '../../features/groups/NotesGrid';
import { ProjectTracker } from '../../features/groups/ProjectTracker';
import { AnnouncementsFeed } from '../../features/groups/AnnouncementsFeed';
import { useAuth, useGroupHub } from '../../hooks';
import styles from './GroupHubPage.module.css';

export function GroupHubPage() {
  const { user } = useAuth();
  const { notes, projects, announcements, addNote, cycleProjectStatus } = useGroupHub();
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('Веб-технології');

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    await addNote({ title, subject, author: user?.name || 'Студент' });
    setTitle('');
    setShowForm(false);
  };

  return (
    <div className={styles.page}>
      <header className={styles.topbar}>
        <div>
          <h1 className={styles.title}>Груповий хаб: {user?.group || 'ІПЗ-11'} (28 учасників)</h1>
          <p className={styles.subtitle}>
            Централізована база конспектів, методичок та командних проєктів без хаосу в чатах
          </p>
        </div>
        <div className={styles.actions}>
          <Button variant="primary" onClick={() => setShowForm((v) => !v)}>
            {showForm ? 'Скасувати' : '+ Завантажити конспект'}
          </Button>
        </div>
      </header>

      {showForm && (
        <Card>
          <form
            onSubmit={handleAddNote}
            style={{ display: 'grid', gridTemplateColumns: '2fr 1fr auto', gap: 12, alignItems: 'end' }}
          >
            <Input
              id="note-title"
              label="Назва конспекту / методички"
              placeholder="Напр.: Шпаргалка з Express та REST API"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label htmlFor="note-subject" style={{ fontSize: '0.8125rem', fontWeight: 600 }}>
                Дисципліна
              </label>
              <select
                id="note-subject"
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
            <Button type="submit" variant="primary">
              Додати
            </Button>
          </form>
        </Card>
      )}

      <div className={styles.grid}>
        <div className={styles.col}>
          <NotesGrid notes={notes} />
          <ProjectTracker projects={projects} onCycleStatus={cycleProjectStatus} />
        </div>
        <div className={styles.col}>
          <AnnouncementsFeed announcements={announcements} />
        </div>
      </div>
    </div>
  );
}
