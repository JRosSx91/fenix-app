// /src/hooks/useTrophyState.ts
import { useState, useEffect } from "react";

export const useTrophyState = (dayId: number) => {
  const storageKey = `fenix-day-${dayId}`;

  // Intentamos leer el estado guardado, si no existe, empezamos con un objeto vacío
  const [completedTrophies, setCompletedTrophies] = useState<
    Record<string, boolean>
  >(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      return saved ? JSON.parse(saved) : {};
    } catch (error) {
      console.error("Error reading from localStorage", error);
      return {};
    }
  });

  // Cada vez que el estado cambia, lo guardamos en localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(
        storageKey,
        JSON.stringify(completedTrophies)
      );
    } catch (error) {
      console.error("Error writing to localStorage", error);
    }
  }, [storageKey, completedTrophies]);

  const toggleTrophy = (trophyId: string) => {
    setCompletedTrophies((prev) => ({
      ...prev,
      [trophyId]: !prev[trophyId],
    }));
  };

  return { completedTrophies, toggleTrophy };
};
