
export enum Difficulty {
  EASY = "EASY",
  MEDIUM = "MEDIUM",
  HARD = "HARD",
}

export interface Question {
  id: string;
  difficulty: Difficulty;
  category: string;
  question: string;
  options: string[];
  answer_index: number;
  explanation: string;
  time_limit_sec: number;
  tags: string[];
  media?: { type: "image"; url: string };
}

export type GameStatus = "start" | "quiz" | "results";
export type QuizMode = "EASY" | "MEDIUM" | "HARD" | "MIXED";

export interface Rank {
  name: string;
  threshold: number;
  badge: string;
}
