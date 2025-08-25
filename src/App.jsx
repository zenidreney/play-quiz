import { useState } from "react";

import Welcome from "./Welcome";
import Game from "./Game";

import { nanoid } from "nanoid";
import he from "he";

import "./App.css";

function App() {
  /*State Variables*/

  const [isGameOn, setIsGameOn] = useState(false);
  const [questionsData, setQuestionsData] = useState([]);

  /*Reset game*/

  function startGame() {
    setIsGameOn(true);
    getQuestions();
  }

  /*Get Questions Utility*/

  function getQuestions() {
    fetch("https://opentdb.com/api.php?amount=5")
      .then((res) => res.json())
      .then((data) => {
        //console.log(data, data.results[0].question);

        const questionsDataArray = data.results;

        const decodedQuestions = questionsDataArray.map((qu) => {
          return {
            id: nanoid(),
            question: he.decode(qu.question),
            correct: qu.correct_answer,
            incorrect: qu.incorrect_answers
          };
        });
        setQuestionsData(decodedQuestions);
      });
  }

  /*App UI*/

  return (
    <main>
      <div className="blob top-blob"></div>

      {!isGameOn ? <Welcome gameOn={startGame} /> : <Game questionsData={questionsData} />}
      <div className="blob bottom-blob"></div>
    </main>
  );
}

export default App;
