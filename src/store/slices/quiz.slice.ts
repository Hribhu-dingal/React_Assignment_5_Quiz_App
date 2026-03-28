import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Question, QuizState } from "../../typescript/interface/quiz.interface";


const initialState: QuizState = {
  questions: [],
  loading: false,
  currentQuestion: 0,
  score: 0,
  selectedAnswer: null,
  isFinished: false,
};

const quizSlice = createSlice({
  name: "quiz",
  initialState,
  reducers: {
    setQuizData: (state, action: PayloadAction<Question[]>) => {
      state.questions = action.payload;
      state.loading = false
    },

    answerQuestion: (state, action: PayloadAction<number>) => {
      state.selectedAnswer = action.payload;

      const current = state.questions[state.currentQuestion];
      if (action.payload === current.correctAnswer) {
        state.score += 1;
      }
    },

    nextQuestion: (state) => {
      if (state.currentQuestion < state.questions.length - 1) {
        state.currentQuestion += 1;
        state.selectedAnswer = null;
      } else {
        state.isFinished = true;
      }
    },

    resetQuiz: (state) => {
      state.currentQuestion = 0;
      state.score = 0;
      state.selectedAnswer = null;
      state.isFinished = false;
    },
  },
});

export const {
  setQuizData,
  answerQuestion,
  nextQuestion,
  resetQuiz,
} = quizSlice.actions;

export default quizSlice.reducer;