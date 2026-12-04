import { useEffect, useState } from "react";

export function getGreeting(displayName: string, date = new Date()) {
  const hour = date.getHours();
  const greeting = hour < 5 ? "Good night" : hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : hour < 21 ? "Good evening" : "Good night";
  const firstName = displayName.trim().split(/\s+/)[0] || displayName;
  return `${greeting}, ${firstName}!`;
}

export function useGreeting(displayName: string) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    let timer: number;
    const schedule = () => {
      const current = new Date();
      const next = new Date(current);
      const boundaries = [5, 12, 17, 21];
      const nextHour = boundaries.find((hour) => hour > current.getHours());
      if (nextHour === undefined) next.setDate(next.getDate() + 1);
      next.setHours(nextHour ?? 5, 0, 0, 50);
      timer = window.setTimeout(() => { setNow(new Date()); schedule(); }, Math.max(next.getTime() - current.getTime(), 1000));
    };
    schedule();
    return () => window.clearTimeout(timer);
  }, []);
  return getGreeting(displayName, now);
}
