import React from "react";
import { fenixProtocol } from "../data/trophies.data";
import { TrophyItem } from "./TrophyItem";
import { useTrophyState } from "../hooks/useTrophyState";

const getProtocolDay = (): number => {
  const startDateString = localStorage.getItem("fenix-start-date");
  if (!startDateString) return 1; // Si no ha empezado, muestra el día 1

  const startDate = new Date(startDateString);
  const today = new Date();

  // Ignoramos la hora para la diferencia
  startDate.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);

  const diffTime = Math.abs(today.getTime() - startDate.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  return diffDays + 1; // +1 porque el primer día es 1, no 0
};

export const FenixDashboard: React.FC = () => {
  // Por ahora, forzamos el día 1. Más adelante lo haremos dinámico.
  const currentDay = getProtocolDay();
  const planForToday = fenixProtocol.find((plan) => plan.day === currentDay);
  const { completedTrophies, toggleTrophy } = useTrophyState(planForToday!.day);
  const totalTrophies = planForToday!.trophies.length;
  const completedCount =
    Object.values(completedTrophies).filter(Boolean).length;
  const progressPercentage =
    totalTrophies > 0 ? (completedCount / totalTrophies) * 100 : 0;

  const startProtocol = () => {
    if (!localStorage.getItem("fenix-start-date")) {
      localStorage.setItem("fenix-start-date", new Date().toISOString());
      window.location.reload(); // Recargamos para que se aplique el día
    }
  };

  if (!planForToday) {
    return (
      <div>
        <h1>Protocolo Fénix</h1>
        <p>¡Felicidades, has completado todos los días del plan!</p>
      </div>
    );
  }

  // Si el protocolo no ha empezado, mostramos un botón para empezar
  if (!localStorage.getItem("fenix-start-date")) {
    return (
      <div>
        <h1>Bienvenido al Protocolo Fénix</h1>
        <button onClick={startProtocol}>Comenzar Día 1</button>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Protocolo Fénix</h1>
        <h2>
          Día {planForToday.day}: {planForToday.title}
        </h2>
        <p>{planForToday.subtitle}</p>
        <div className="progress-bar-container">
          <div
            className="progress-bar-fill"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
        <p>
          {completedCount} de {totalTrophies} trofeos completados
        </p>
      </header>
      <div className="trophy-list">
        {planForToday.trophies.map((trophy) => (
          <TrophyItem
            key={trophy.id}
            trophy={trophy}
            isCompleted={!!completedTrophies[trophy.id]} // Pasa el estado de completado
            onToggle={() => toggleTrophy(trophy.id)} // Pasa la función para cambiarlo
          />
        ))}
      </div>
    </div>
  );
};
