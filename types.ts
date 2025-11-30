export type Language = 'ru' | 'es';

export interface LocalizedText {
  ru: string;
  es: string;
}

export interface Example {
  sentence: string; // Always Spanish
  context: LocalizedText; // Explanation of why this conditional is used
}

export interface TheorySection {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  formula: string;
  examples: Example[];
  mistakes: LocalizedText[];
}

export interface DialogueLine {
  speaker: string;
  text: string;
}

export interface Dialogue {
  title: LocalizedText;
  lines: DialogueLine[];
  commentary: LocalizedText;
}

export interface QuizQuestion {
  id: number;
  question: string; // Spanish
  options: string[]; // Spanish
  correctAnswer: number; // Index
  explanation: string; // Spanish
}

export interface ReadingText {
  title: string;
  content: string;
  questions: {
    question: string;
    answer: string;
  }[];
  instruction: LocalizedText;
}