/**
 * Розрахунок Smart Priority Score (0–100) на основі кількості днів до дедлайну та ваги в балах.
 */
export function calculatePriorityScore(daysLeft, weightPoints = 10) {
  const urgency = Math.max(0, Math.min(60, (10 - daysLeft) * 6));
  const weightFactor = Math.max(0, Math.min(40, weightPoints * 2));
  return Math.round(urgency + weightFactor);
}
