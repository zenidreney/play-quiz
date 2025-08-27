import { useState } from "react";

import Welcome from "./Welcome";
import Game from "./Game";
import { shuffle } from "./utils";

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
        const questionsDataArray = data.results;
        const decodedQuestions = questionsDataArray.map((qu) => {
          const options = [qu.correct_answer, ...qu.incorrect_answers];

          const optionObjects = options.map((option) => {
            return { id: nanoid(), text: he.decode(option), isCorrect: option === qu.correct_answer, isChecked: false };
          });
          const shuffledOptionObjects = shuffle(optionObjects);

          //console.log(shuffledOptionObjects);

          return {
            id: nanoid(),
            question: he.decode(qu.question),
            options: shuffledOptionObjects
          };
        });
        setQuestionsData(decodedQuestions);
      });
  }

  function handleOptionBtn(e) {
    console.log(e.target.id);
  }

  /*App UI*/

  return (
    <main>
      <div className="blob top-blob"></div>

      {!isGameOn ? (
        <Welcome gameOn={startGame} />
      ) : (
        <Game questionsData={questionsData} handleOptionBtn={handleOptionBtn} />
      )}
      <div className="blob bottom-blob"></div>
    </main>
  );
}

export default App;
