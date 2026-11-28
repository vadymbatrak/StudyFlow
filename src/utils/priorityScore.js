/**
 * Розрахунок Smart Priority Score (0–100) на основі кількості днів до дедлайну та ваги в балах.
 */
export function calculatePriorityScore(daysLeft, weightPoints = 10) {
  const urgency = Math.max(0, Math.min(60, (10 - daysLeft) * 6));
  const weightFactor = Math.max(0, Math.min(40, weightPoints * 2));
  return Math.round(urgency + weightFactor);
}

export function getPriorityMeta(score) {
  if (score >= 85) return { label: `Критичний (${score})`, tone: 'red' };
  if (score >= 70) return { label: `Високий (${score})`, tone: 'amber' };
  if (score >= 50) return { label: `Середній (${score})`, tone: 'blue' };
  return { label: `Низький (${score})`, tone: 'green' };
}

export function getSubjectTone(subject) {
  const map = {
    'Веб-технології': 'blue',
    'Програмування (C)': 'amber',
    'Бази даних': 'purple',
    'Вища математика': 'green',
  };
  return map[subject] || 'blue';
}
