import { useState } from "react";
import Welcome from "./Welcome";
import Game from "./Game";
import he from "he";


import "./App.css";

function App() {
  /*State Variables*/

  const [isGameOn, setIsGameOn] = useState(false);
  const [questions, setQuestions] = useState(["hello"]);

  /*Reset game*/

  function startGame() {
    setIsGameOn(true);
    getQuestions();
  }

  /*Get Quesions Utility*/

  function getQuestions() {
    fetch("https://opentdb.com/api.php?amount=5")
      .then((res) => res.json())
      .then((data) => {
      
      
        //console.log(data, data.results[0].question);
      
      const questionsDataArray = data.results
      
      console.log(questionsDataArray)
      
      const questionItems = questionsDataArray.map(questionData => {
        return he.decode(questionData.question)
      })
      
      setQuestions(questionItems)
      
     
      
    
    
    });
  }

  /*App UI*/

  return (
    <main>
      <div className="blob top-blob"></div>

      {!isGameOn ? <Welcome gameOn={startGame} /> : <Game questions={questions}/>}
      <div className="blob bottom-blob"></div>
    </main>
  );
}

export default App;
