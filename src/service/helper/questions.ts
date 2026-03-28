import type { Question } from "../../typescript/interface/quiz.interface";

export const questions: Question[] = [
  {
    id: 1,
    question: "What is React?",
    options: ["Library", "Framework", "Language", "Tool"],
    correctAnswer: 0,
  },
  {
    id: 2,
    question: "Redux is used for?",
    options: ["Styling", "State Management", "Routing", "Testing"],
    correctAnswer: 1,
  },
  {
    id: 3,
    question: "Which hook is used for state in React?",
    options: ["useEffect", "useState", "useRef", "useMemo"],
    correctAnswer: 1,
  },
  {
    id: 4,
    question: "What does JSX stand for?",
    options: [
      "JavaScript XML",
      "Java Syntax Extension",
      "JSON XML",
      "JavaScript Extension",
    ],
    correctAnswer: 0,
  },
  {
    id: 5,
    question: "Which method is used to dispatch actions in Redux?",
    options: ["emit()", "dispatch()", "call()", "send()"],
    correctAnswer: 1,
  },
  {
    id: 6,
    question: "Which hook is used for side effects?",
    options: ["useState", "useEffect", "useReducer", "useCallback"],
    correctAnswer: 1,
  },
  {
    id: 7,
    question: "What is the default port for React app?",
    options: ["3000", "8080", "5000", "4200"],
    correctAnswer: 0,
  },
  {
    id: 8,
    question: "Which library is used for routing in React?",
    options: ["React Router", "Redux Router", "Next Router", "RouterJS"],
    correctAnswer: 0,
  },
  {
    id: 9,
    question: "What is used to create global state in Redux Toolkit?",
    options: ["createStore", "createSlice", "configureApp", "createReducer"],
    correctAnswer: 1,
  },
  {
    id: 10,
    question: "Which keyword is used to export a component?",
    options: ["return", "export", "default", "import"],
    correctAnswer: 1,
  },
];