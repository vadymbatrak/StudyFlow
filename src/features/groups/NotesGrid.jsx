import { Badge, Card } from '../../components/ui';
import styles from './Groups.module.css';

const NOTES = [
  {
    tag: 'Веб-технології • PDF',
    tone: 'blue',
    title: 'Шпаргалка з CSS Modules, Flexbox та Grid',
    meta: 'Автор: Олександр К. • ★ 4.9 (22 оцінки)',
  },
  {
    tag: 'Програмування C • MD',
    tone: 'amber',
    title: 'Вказівники, malloc/free та робота з файлами',
    meta: 'Автор: Марія В. • ★ 4.8 (19 оцінок)',
  },
  {
    tag: 'Бази даних • SQL',
    tone: 'purple',
    title: 'Приклади JOIN-запитів та індексів у PostgreSQL',
    meta: 'Автор: Дмитро С. • ★ 4.7 (15 оцінок)',
  },
  {
    tag: 'Вища математика • PDF',
    tone: 'green',
    title: 'Повний конспект лекцій: Модуль 2 (Матриці)',
    meta: 'Автор: Анна Т. • ★ 5.0 (25 оцінок)',
  },
];

export function NotesGrid() {
  return (
    <Card>
      <h2 className={styles.sectionTitle}>База знань та конспектів групи</h2>
      <div className={styles.notesGrid}>
        {NOTES.map((note) => (
          <article key={note.title} className={styles.noteCard}>
            <Badge tone={note.tone}>{note.tag}</Badge>
            <h3 className={styles.noteTitle}>{note.title}</h3>
            <p className={styles.noteMeta}>{note.meta}</p>
          </article>
        ))}
      </div>
    </Card>
  );
}
