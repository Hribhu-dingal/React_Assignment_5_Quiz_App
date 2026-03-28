import { useEffect } from "react";
import { setQuizData } from "../store/slices/quiz.slice";
import type { RootState } from "../typescript/type/redux.type";
import { questions } from "../service/helper/questions";
import Result from "../components/Result";
import Quiz from "../components/Quiz";
import { useAppDispatch, useAppSeletor } from "../service/helper/redux";


function Home() {
  const dispatch = useAppDispatch();
  const { isFinished } = useAppSeletor((state: RootState) => state.quiz);

  useEffect(() => {
    const shuffleQuiz = [...questions].sort(()=>Math.random()-0.5)
    dispatch(setQuizData(shuffleQuiz));
  }, [dispatch]);

  return <>{isFinished === true ? <Result /> : <Quiz />}</>;
}

export default Home;