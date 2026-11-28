import { Card } from '../../components/ui';
import styles from './Groups.module.css';

const ANNOUNCEMENTS = [
  {
    title: 'Дедлайн Лабораторної №4 з Веб-технологій',
    text: 'Здати базову верстку 3 сторінок + авторизації на CSS Modules без сторонніх фреймворків.',
    color: '#ef4444',
  },
  {
    title: 'Оновлена методичка з Баз даних',
    text: 'Додано шаблон оформлення ER-діаграм та приклади DDL-скриптів у розділ «База знань».',
    color: '#2563eb',
  },
  {
    title: 'Спільна підготовка до модульної контрольної',
    text: 'У четвер о 19:00 у голосовому каналі розбираємо типові задачі з лінійної алгебри.',
    color: '#10b981',
  },
];

export function AnnouncementsFeed() {
  return (
    <Card>
      <h2 className={styles.sectionTitle}>Важливі оголошення групи</h2>
      {ANNOUNCEMENTS.map((ann) => (
        <article
          key={ann.title}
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
