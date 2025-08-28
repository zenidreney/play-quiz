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
  const [isGameChecked, setIsGameChecked] = useState(false);
  const [questionsData, setQuestionsData] = useState([]);
  const [correctCount, setCorrectCount] = useState("");

  /*Start Reset Game*/

  function startGame() {
    setIsGameOn(true);
    getQuestions();
    setCorrectCount("");
    setIsGameChecked(false);
  }

  /*Get Questions from API with event handler based on user click*/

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
  
  /*Logic to choose from provided options*/

  function handleOptionBtn(e) {
    const clickedQuestion = questionsData.find((qu) => {
      return qu.options.some((option) => option.id === e.target.id);
    });
    const clickedOption = clickedQuestion.options.find((option) => option.id === e.target.id);
    //console.log(e.target.id, clickedQuestion.id, clickedOption.id)

    setQuestionsData((prev) => {
      const newQuestionsData = prev.map((qu) => {
        if (qu.id === clickedQuestion.id) {
          //console.log("Updating Question", qu.id);
          return {
            ...qu,
            options: qu.options.map((option) => {
              return {
                ...option,
                isChecked: option.id === clickedOption.id
              };
            })
          };
        } else {
          return qu;
        }
      });
      //console.log("New Questions State", newQuestionsData);
      return newQuestionsData;
    });
  }
  
  /*Logic to check the correct answers*/
  
  function handleCheckAnswers() {
    console.log("Checking")
    const correctAnswers = questionsData.map(qu => {
     return qu.options.some(option => {
        return option.isChecked && option.isCorrect
      })
    })
    
    
    const correctAnswersLength = questionsData.filter(qu => {
     return qu.options.some(option => {
        return option.isChecked && option.isCorrect
      })
    }).length
    
    console.log(correctAnswers, correctAnswersLength)
    
    setCorrectCount(correctAnswersLength)
    setIsGameChecked(true)
  }

  /*App UI*/

  return (
    <main>
      <div className="blob top-blob"></div>

      {!isGameOn ? (
        <Welcome gameOn={startGame} />
      ) : (
        <Game 
          questionsData={questionsData} 
          handleOptionBtn={handleOptionBtn} 
          handleCheckAnswers={handleCheckAnswers}
          isGameChecked={isGameChecked}
          correctCount={correctCount}
          newGame={startGame} />
      )}
      
      <div className="blob bottom-blob"></div>
    </main>
  );
}

export default App;
