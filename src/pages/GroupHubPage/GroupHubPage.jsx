import { Button } from '../../components/ui';
import { NotesGrid } from '../../features/groups/NotesGrid';
import { ProjectTracker } from '../../features/groups/ProjectTracker';
import { AnnouncementsFeed } from '../../features/groups/AnnouncementsFeed';
import styles from './GroupHubPage.module.css';

export function GroupHubPage() {
  return (
    <div className={styles.page}>
      <header className={styles.topbar}>
        <div>
          <h1 className={styles.title}>Груповий хаб: ІПЗ-11 (28 учасників)</h1>
          <p className={styles.subtitle}>
            Централізована база конспектів, методичок та командних проєктів без хаосу в чатах
          </p>
        </div>
        <div className={styles.actions}>
          <Button variant="outline">Запросити по коду</Button>
          <Button variant="primary">+ Завантажити конспект</Button>
        </div>
      </header>

      <div className={styles.grid}>
        <div className={styles.col}>
          <NotesGrid />
          <ProjectTracker />
        </div>
        <div className={styles.col}>
          <AnnouncementsFeed />
        </div>
      </div>
    </div>
  );
}
