import { useState } from "react";
import Welcome from "./Welcome";
import Game from "./Game";
import "./App.css"



function App() {
  const [isGameOn, setIsGameOn] = useState(false);
  
  function startGame() {
    setIsGameOn(true)
  }
  
  return <main>
          <div className="blob top-blob"></div>
  
          {!isGameOn ? <Welcome gameOn={startGame} /> : <Game />}
          
          <div className="blob bottom-blob"></div>
        </main>;
}

export default App;
