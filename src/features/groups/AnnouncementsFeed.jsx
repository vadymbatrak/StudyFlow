import { Card } from '../../components/ui';
import styles from './Groups.module.css';

export function AnnouncementsFeed({ announcements = [] }) {
  return (
    <Card>
      <h2 className={styles.sectionTitle}>Важливі оголошення групи</h2>
      {announcements.map((ann) => (
        <article
          key={ann.id}
          className={styles.announcement}
          style={{ borderLeftColor: ann.color }}
        >
          <h3 className={styles.annTitle}>{ann.title}</h3>
          <p className={styles.annText}>{ann.text}</p>
        </article>
      ))}
    </Card>
  );
}
