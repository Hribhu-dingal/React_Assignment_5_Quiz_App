import type { RootState } from "../typescript/type/redux.type";
import { resetQuiz } from "../store/slices/quiz.slice";
import { useAppDispatch, useAppSeletor } from "../service/helper/redux";
import { Button, Card, Container, Fade, Typography } from "@mui/material";

const Result = () => {
  const dispatch = useAppDispatch();
  const { score, questions } = useAppSeletor((state: RootState) => state.quiz);

  return (
    <>
      <Container
        sx={{
          textAlign: "center",
          p: 6,
        }}
        maxWidth={"sm"}
      >
        <Fade in timeout={500}>
          <Card
            sx={{
              borderRadius: 3,
              boxShadow: 4,
              p: 8,
              backgroundColor: "#fff",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <Typography
              variant="h5"
              sx={{
                fontSize: "xl",
                fontWeight: "bold",
                textAlign: "center",
                color: "#9c2e9f",
              }}
            >
              Score: {score} / {questions.length}
            </Typography>

            <Button
              variant="contained"
              onClick={() => dispatch(resetQuiz())}
              sx={{
                mt: 4,
                px: 4,
                py: 2,
                color: "white",
                background: "linear-gradient(45deg, #9c2e9f, #ffcefe)",
              }}
            >
              Restart Quiz
            </Button>
          </Card>
        </Fade>
      </Container>
    </>
  );
};

export default Result;
