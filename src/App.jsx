import { useState } from "react";
import "./App.css";

function App() {
  const choices = ["Rock", "Paper", "Scissors"];

  const [userChoice, setUserChoice] = useState("");
  const [computerChoice, setComputerChoice] = useState("");
  const [result, setResult] = useState("");

  const [wins, setWins] = useState(0);
  const [losses, setLosses] = useState(0);
  const [draws, setDraws] = useState(0);

  const playGame = (choice) => {
    const randomChoice =
      choices[Math.floor(Math.random() * choices.length)];

    setUserChoice(choice);
    setComputerChoice(randomChoice);

    if (choice === randomChoice) {
      setResult("It's a Draw ");
      setDraws(draws + 1);
    } else if (
      (choice === "Rock" && randomChoice === "Scissors") ||
      (choice === "Scissors" && randomChoice === "Paper") ||
      (choice === "Paper" && randomChoice === "Rock")
    ) {
      setResult("You Win ");
      setWins(wins + 1);
    } else {
      setResult("You Lose ");
      setLosses(losses + 1);
    }
  };

  /* RESET EVERYTHING */
  const resetGame = () => {
    setUserChoice("");
    setComputerChoice("");
    setResult("");
    setWins(0);
    setLosses(0);
    setDraws(0);
  };

  return (
    <div className="container">
      <h1>Rock Paper Scissors</h1>

      {/* SCORE BOARD */}
      <div className="score-board">
        <span>Wins: {wins}</span>
        <span>Draws: {draws}</span>
        <span>Losses: {losses}</span>
      </div>

      {/* GAME BUTTONS */}
      <div className="buttons">
        <button onClick={() => playGame("Rock")}> Rock</button>
        <button onClick={() => playGame("Paper")}> Paper</button>
        <button onClick={() => playGame("Scissors")}> Scissors</button>
      </div>

      {/* RESULT */}
      {userChoice && (
        <div className="result-box">
          <p>You: <strong>{userChoice}</strong></p>
          <p>Computer: <strong>{computerChoice}</strong></p>
          <h2>{result}</h2>
        </div>
      )}

      {/* RESET GAME */}
      <button className="reset-btn" onClick={resetGame}>
        Reset Game
      </button>
    </div>
  );
}

export default App;
