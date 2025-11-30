import { TheorySection, Dialogue, QuizQuestion, ReadingText, LocalizedText } from './types';

export const UI_LABELS = {
  heroTitle: {
    ru: "Условные предложения в испанском",
    es: "Las Oraciones Condicionales"
  },
  heroSubtitle: {
    ru: "Полный гид: от теории к практике",
    es: "Guía completa: de la teoría a la práctica"
  },
  nav: {
    theory: { ru: "Теория", es: "Teoría" },
    situations: { ru: "Ситуации", es: "Situaciones" },
    exercises: { ru: "Упражнения", es: "Ejercicios" },
    reading: { ru: "Чтение", es: "Lectura" }
  },
  common: {
    formula: { ru: "Формула", es: "Fórmula" },
    examples: { ru: "Примеры", es: "Ejemplos" },
    mistakes: { ru: "Типичные ошибки", es: "Errores comunes" },
    showAnswer: { ru: "Показать ответ", es: "Ver respuesta" },
    hideAnswer: { ru: "Скрыть ответ", es: "Ocultar respuesta" },
    check: { ru: "Проверить", es: "Comprobar" },
    correct: { ru: "Правильно!", es: "¡Correcto!" },
    incorrect: { ru: "Попробуйте еще раз", es: "Inténtalo de nuevo" },
    audioPlaceholder: { ru: "Аудио пример (заглушка)", es: "Ejemplo de audio (marcador)" }
  }
};

export const THEORY_DATA: TheorySection[] = [
  {
    id: "type0",
    title: { ru: "Тип 0: Реальные факты", es: "Tipo 0: Verdades universales" },
    description: {
      ru: "Используется для описания научных фактов, общеизвестных истин или рутинных действий. Если происходит А, то всегда происходит Б.",
      es: "Se usa para describir hechos científicos, verdades generales o rutinas. Si ocurre A, siempre ocurre B."
    },
    formula: "Si + Presente de Indicativo, Presente de Indicativo",
    examples: [
      {
        sentence: "Si **calientas** el agua a 100 grados, **hierve**.",
        context: { ru: "Физический закон.", es: "Ley física." }
      },
      {
        sentence: "Si **tengo** hambre, **como** algo.",
        context: { ru: "Обычное, рутинное действие.", es: "Acción habitual." }
      }
    ],
    mistakes: [
      { ru: "Не используйте будущее время в главной части для 0-го типа (это будет 1-й тип).", es: "No usar futuro en la oración principal (eso sería Tipo 1)." }
    ]
  },
  {
    id: "type1",
    title: { ru: "Тип 1: Реальное будущее", es: "Tipo 1: Condición Real / Probable" },
    description: {
      ru: "Выражает условие, которое вполне может исполниться в будущем или настоящем. Это планы, обещания, прогнозы.",
      es: "Expresa una condición que es muy probable que se cumpla en el futuro o presente. Planes, promesas, predicciones."
    },
    formula: "Si + Presente, Futuro / Ir a + Inf / Imperativo",
    examples: [
      {
        sentence: "Si **estudias**, **aprobarás** el examen.",
        context: { ru: "Прогноз на будущее.", es: "Predicción futura." }
      },
      {
        sentence: "Si **vienes** a Madrid, **llámame**.",
        context: { ru: "Приказ/просьба (Imperativo).", es: "Orden/Petición (Imperativo)." }
      }
    ],
    mistakes: [
      { ru: "Никогда не ставьте Futuro сразу после Si.", es: "Nunca poner Futuro inmediatamente después de Si." }
    ]
  },
  {
    id: "type2",
    title: { ru: "Тип 2: Нереальное настоящее", es: "Tipo 2: Irreal del Presente" },
    description: {
      ru: "Описывает гипотетические ситуации в настоящем или будущем, которые маловероятны или невозможны (мечты, советы). «Если бы я был...»",
      es: "Describe situaciones hipotéticas en el presente o futuro, poco probables o imposibles. Consejos, deseos."
    },
    formula: "Si + Imperfecto de Subjuntivo, Condicional Simple",
    examples: [
      {
        sentence: "Si **tuviera** más dinero, **viajaría** por todo el mundo.",
        context: { ru: "Мечта, сейчас денег нет.", es: "Deseo, situación actual contraria." }
      },
      {
        sentence: "Si yo **fuera** tú, **hablaría** con él.",
        context: { ru: "Совет.", es: "Consejo." }
      }
    ],
    mistakes: [
      { ru: "Не путать с настоящим временем. Обязательно Subjuntivo после Si.", es: "No confundir con presente. Obligatorio Subjuntivo después de Si." }
    ]
  },
  {
    id: "type3",
    title: { ru: "Тип 3: Нереальное прошлое", es: "Tipo 3: Irreal del Pasado" },
    description: {
      ru: "Относится к прошлому. Ситуация уже произошла, изменить её нельзя. Выражает сожаление или критику.",
      es: "Se refiere al pasado. La situación ya ocurrió y no se puede cambiar. Expresa arrepentimiento o crítica."
    },
    formula: "Si + Pluscuamperfecto Subjuntivo, Condicional Compuesto",
    examples: [
      {
        sentence: "Si lo **hubiera sabido**, no **habría venido**.",
        context: { ru: "Сожаление о прошлом.", es: "Arrepentimiento sobre el pasado." }
      },
      {
        sentence: "Si **hubieras estudiado**, **habrías aprobado**.",
        context: { ru: "Упрек по поводу прошедшего события.", es: "Reproche sobre un evento pasado." }
      }
    ],
    mistakes: [
      { ru: "Сложные составные времена. Внимательно следите за вспомогательным глаголом haber.", es: "Tiempos compuestos complejos. Cuidado con el auxiliar haber." }
    ]
  }
];

export const DIALOGUES: Dialogue[] = [
  {
    title: { ru: "В магазине одежды", es: "En la tienda de ropa" },
    lines: [
      { speaker: "Cliente", text: "Me gusta esta camisa, pero es muy cara." },
      { speaker: "Vendedor", text: "Si compra dos, le haremos un descuento del 50% en la segunda." },
      { speaker: "Cliente", text: "¡Ah, genial! Si me queda bien, me llevo las dos." }
    ],
    commentary: {
      ru: "Используется Тип 1 (Si compra... haremos, Si me queda... me llevo) для реальных условий покупки.",
      es: "Se usa el Tipo 1 para condiciones reales de compra."
    }
  },
  {
    title: { ru: "Разговор о лотерее", es: "Hablando de la lotería" },
    lines: [
      { speaker: "Ana", text: "¿Qué harías si te tocara la lotería?" },
      { speaker: "Luis", text: "Si me tocara, dejaría de trabajar y me compraría una isla." },
      { speaker: "Ana", text: "Yo no. Si ganara mucho dinero, fundaría una ONG." }
    ],
    commentary: {
      ru: "Используется Тип 2 (Si tocara... dejaría) для мечтаний и маловероятных гипотез.",
      es: "Se usa el Tipo 2 para sueños e hipótesis poco probables."
    }
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "Si ____ (tener) tiempo mañana, iré al cine contigo.",
    options: ["tengo", "tuviera", "tendré"],
    correctAnswer: 0,
    explanation: "Es una condición posible en el futuro (Tipo 1). Si + Presente, Futuro."
  },
  {
    id: 2,
    question: "Si ____ (ser) rico, viviría en un castillo.",
    options: ["soy", "fuera", "sido"],
    correctAnswer: 1,
    explanation: "Es una situación hipotética en el presente (Tipo 2). Si + Imperfecto Subjuntivo."
  },
  {
    id: 3,
    question: "No llegaste a tiempo. Si ____ (levantarse) antes, no habrías perdido el tren.",
    options: ["te levantaras", "te hubieras levantado", "te levantes"],
    correctAnswer: 1,
    explanation: "Es un reproche sobre el pasado (Tipo 3). Si + Pluscuamperfecto Subjuntivo."
  }
];

export const READING_TEXT: ReadingText = {
  title: "Un día desafortunado",
  content: "Ayer fue un día terrible para Juan. Se despertó tarde porque su alarma no sonó. Si la alarma hubiera sonado, Juan se habría despertado a tiempo. Como salió tarde de casa, perdió el autobús. Si hubiera llegado a la parada cinco minutos antes, habría cogido el autobús. Al final, tuvo que ir en taxi y gastó mucho dinero. Si no hubiera gastado tanto dinero en el taxi, podría haber ido al cine por la noche. Ahora Juan piensa: 'Si mañana me despierto pronto, todo será diferente'.",
  instruction: {
    ru: "Прочитайте текст и ответьте на вопросы. Обратите внимание на использование Типа 3 (прошлое) и Типа 1 (планы на завтра).",
    es: "Lee el texto y responde a las preguntas. Fíjate en el uso del Tipo 3 (pasado) y Tipo 1 (futuro)."
  },
  questions: [
    {
      question: "¿Por qué perdió Juan el autobús?",
      answer: "Porque salió tarde de casa (Si hubiera llegado antes...)."
    },
    {
      question: "¿Qué tipo de condicional usa Juan al final del texto?",
      answer: "Tipo 1 (Si mañana me despierto..., será...)."
    }
  ]
};

export const COMPLETION_EXERCISES = [
  {
    prompt: "Si mañana hace buen tiempo, ... (Plan)",
    answer: "iremos a la playa / saldremos a pasear."
  },
  {
    prompt: "Si yo fuera el presidente, ... (Hipótesis)",
    answer: "cambiaría muchas leyes / ayudaría a los pobres."
  },
  {
    prompt: "Si hubiera estudiado más para el examen, ... (Pasado)",
    answer: "habría sacado mejor nota."
  }
];