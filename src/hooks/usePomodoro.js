import { useEffect, useState } from 'react';

const DEFAULT_SECONDS = 25 * 60;

export function usePomodoro(initialSeconds = DEFAULT_SECONDS) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(false);
  const [completedSessions, setCompletedSessions] = useState(2);

  useEffect(() => {
    if (!isRunning) return undefined;

    const timerId = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          setCompletedSessions((s) => s + 1);
          return initialSeconds;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerId);
  }, [isRunning, initialSeconds]);

  const toggle = () => setIsRunning((prev) => !prev);
  const reset = () => {
    setIsRunning(false);
    setSecondsLeft(initialSeconds);
  };

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const seconds = String(secondsLeft % 60).padStart(2, '0');

  return {
    formattedTime: `${minutes}:${seconds}`,
    isRunning,
    completedSessions,
    toggle,
    reset,
  };
}
