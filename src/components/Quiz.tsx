import type { RootState } from "../typescript/type/redux.type";
import { answerQuestion, nextQuestion } from "../store/slices/quiz.slice";
import { useAppDispatch, useAppSeletor } from "../service/helper/redux";
import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Fade,
  LinearProgress,
  Skeleton,
  Typography,
} from "@mui/material";

const Quiz = () => {
  const dispatch = useAppDispatch();

  const { questions, currentQuestion, selectedAnswer, loading } = useAppSeletor(
    (state: RootState) => state.quiz,
  );

  const question = questions[currentQuestion];
  // console.log("questions",question);

  // // Safety check
  if (!question) return null;

  //  Progress calculation
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <>
      {" "}
      {loading === true ? (
        <Box>
          <Skeleton />
          <Skeleton animation="wave" />
          <Skeleton animation={false} />
        </Box>
      ) : (
        <Container
          maxWidth="sm"
          sx={{ pt: 8, background: "linear-gradient(45deg, #915a93, #f0b8f2" }}
        >
          {/* Progress Bar */}
          <Box sx={{ mb: 3 }}>
            <Typography variant="body2" mb={1}>
              Question {currentQuestion + 1} of {questions.length}
            </Typography>
            <LinearProgress
              variant="determinate"
              value={progress}
              sx={{ height: 8, borderRadius: 5 }}
            />
          </Box>

          {/* Animated Card */}
          <Fade in timeout={500} key={currentQuestion}>
            <Card sx={{ borderRadius: 3, boxShadow: 4 }}>
              <CardContent>
                {/* Question */}
                <Typography
                  variant="h6"
                  fontWeight="bold"
                  mb={3}
                  sx={{ color: "#9c2e9f" }}
                >
                  {question.question}
                </Typography>

                {/* Options */}
                <Box>
                  {question.options.map((opt, index) => {
                    const isSelected = selectedAnswer === index;

                    return (
                      <Button
                        key={index}
                        fullWidth
                        variant={isSelected ? "contained" : "outlined"}
                        onClick={() => dispatch(answerQuestion(index))}
                        sx={{
                          backgroundColor: isSelected
                            ? "#fbcbfd"
                            : "transparent",
                          color: "#9c2e9f",
                          border: "1px solid #9c2e9f",
                          justifyContent: "flex-start",
                          textTransform: "none",
                          mb: 2,
                          borderRadius: 2,
                          transition: "all 0.3s ease",
                        }}
                      >
                        {opt}
                      </Button>
                    );
                  })}
                </Box>

                {/* Next Button */}
                <Button
                  fullWidth
                  disabled={selectedAnswer === null}
                  onClick={() => dispatch(nextQuestion())}
                  sx={{
                    mt: 3,
                    py: 1.5,
                    borderRadius: 2,
                    background: "linear-gradient(45deg, #9c2e9f, #ffcefe)",
                    color: "white",
                    "&:hover": {
                      background: "linear-gradient(45deg, #830d75, #ffcefe)",
                    },
                  }}
                >
                  {currentQuestion === questions.length - 1 ? "Finish" : "Next"}
                </Button>
              </CardContent>
            </Card>
          </Fade>
        </Container>
      )}
    </>
  );
};

export default Quiz;
