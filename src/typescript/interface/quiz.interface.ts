export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface QuizState {
  questions: Question[];
  loading:boolean,
  currentQuestion: number;
  score: number;
  selectedAnswer: number | null;
  isFinished: boolean;
}