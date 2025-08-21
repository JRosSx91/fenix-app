export interface Trophy {
  id: string;
  type: "Oro" | "Plata" | "Bronce" | "Diamante" | "Platino";
  title: string;
  condition: string;
  category:
    | "Crítico"
    | "Sistémico"
    | "Nutrición"
    | "Estándar"
    | "Disciplina"
    | "Secreto"
    | "Hito";
}

export interface DailyPlan {
  day: number;
  title: string;
  subtitle: string;
  trophies: Trophy[];
}

// Aquí está el manifiesto v2.0 completo en formato de datos estructurados
export const fenixProtocol: DailyPlan[] = [
  {
    day: 1,
    title: "DÍA DE ADQUISICIÓN",
    subtitle: "Ejercicio: Tracción 1 | Estudio: Nuevas tecnologías",
    trophies: [
      {
        id: "d1-t1",
        type: "Oro",
        title: "Día Cero: Tabula Rasa",
        condition: "0 consumo de tabaco, cannabis y cocaína.",
        category: "Crítico",
      },
      {
        id: "d1-t2",
        type: "Plata",
        title: "Mente Clara",
        condition: "0 consumo de cafeína.",
        category: "Disciplina",
      },
      {
        id: "d1-t3",
        type: "Bronce",
        title: "Protocolo de Hidratación",
        condition: "Beber al menos 2 litros de agua.",
        category: "Sistémico",
      },
      {
        id: "d1-t4",
        type: "Bronce",
        title: "Arranque Limpio",
        condition: "Completar el desayuno según el plan.",
        category: "Nutrición",
      },
      {
        id: "d1-t5",
        type: "Bronce",
        title: "Compilador en Marcha",
        condition: "Completar el bloque de estudio principal.",
        category: "Estándar",
      },
      {
        id: "d1-t6",
        type: "Bronce",
        title: "Primer Impulso",
        condition: "Completar la sesión de ejercicio.",
        category: "Estándar",
      },
      {
        id: "d1-t7",
        type: "Plata",
        title: "Ejecución Técnica",
        condition: "Enfocarse en la forma correcta durante el ejercicio.",
        category: "Secreto",
      },
      {
        id: "d1-t8",
        type: "Bronce",
        title: "Cierre de Sistema",
        condition: "Realizar la rutina pre-sueño sin pantallas.",
        category: "Disciplina",
      },
      {
        id: "d1-t9",
        type: "Platino",
        title: "Ejecución Nominal",
        condition: "Conseguir todos los trofeos del Día 1.",
        category: "Hito",
      },
    ],
  },
  // ... (Aquí irían los datos para los días 2 al 10. Por brevedad, los omito,
  // pero puedes añadirlos tú mismo siguiendo la misma estructura.)
];
