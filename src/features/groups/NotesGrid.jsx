import { Badge, Card } from '../../components/ui';
import styles from './Groups.module.css';

export function NotesGrid({ notes = [] }) {
  return (
    <Card>
      <h2 className={styles.sectionTitle}>База знань та конспектів групи ({notes.length})</h2>
      <div className={styles.notesGrid}>
        {notes.map((note) => (
          <article key={note.id} className={styles.noteCard}>
            <Badge tone={note.tone}>{note.tag}</Badge>
            <h3 className={styles.noteTitle}>{note.title}</h3>
            <p className={styles.noteMeta}>
              Автор: {note.author} • ★ {note.rating} ({note.votes} оцінок)
            </p>
          </article>
        ))}
      </div>
    </Card>
  );
}
