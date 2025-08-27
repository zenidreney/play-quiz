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
        //console.log(data);

        const questionsDataArray = data.results;

        const decodedQuestions = questionsDataArray.map((qu) => {
          const options = [qu.correct_answer, ...qu.incorrect_answers];

          //console.log(options)

          const optionObjects = options.map((option) => {
              return { id: nanoid(), text: option, isCorrect: option === qu.correct_answer };
          });

          //console.log(optionObjects);

          const shuffledOptionObjects = shuffle(optionObjects);

          //console.log(shuffledOptionObjects)

          return {
            id: nanoid(),
            question: he.decode(qu.question),
            options: shuffledOptionObjects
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
