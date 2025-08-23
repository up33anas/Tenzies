import Die from "./components/Die";
import { useState, useRef, useEffect } from "react";
import Confetti from "react-confetti";
import { nanoid } from "nanoid";

export default function App() {
  const [dice, setDice] = useState(() => generateAllNewDice());
  const [time, setTime] = useState(0);
  const [rollCount, setRollCount] = useState(0);
  const [gameWon, setGameWon] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const buttonRef = useRef(null);
  const allHeld = dice.every((die) => die.isHeld);

  // to check the winning state
  useEffect(() => {
    const allSame =
      dice.length > 0 && dice.every((die) => die.value === dice[0].value);
    setGameWon(allSame); // change winning status to true
    setIsRunning(!allSame); // stop running
  }, [dice]);

  // to focus on the button for new game
  useEffect(() => {
    if (gameWon) buttonRef.current.focus();
  }, [gameWon]);

  // timer
  useEffect(() => {
    let timer;
    if (isRunning) {
      timer = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [isRunning]);

  function generateAllNewDice() {
    return new Array(10).fill(0).map(() => ({
      value: Math.ceil(Math.random() * 6),
      isHeld: false,
      id: nanoid(),
    }));
  }

  function rollDice() {
    if (gameWon) {
      setDice(generateAllNewDice());
      setTime(0);
      setRollCount(0);
      setIsRunning(false);
      setGameWon(false);
    } else {
      if (!isRunning && rollCount === 0) {
        setIsRunning(true);
      }
      setRollCount((prev) => prev + 1);
      setDice((oldDice) =>
        oldDice.map((die) =>
          !die.isHeld ? { ...die, value: Math.ceil(Math.random() * 6) } : die
        )
      );
    }
  }

  const diceElements = dice.map((dieObj) => (
    <Die
      value={dieObj.value}
      isHeld={dieObj.isHeld}
      hold={() => hold(dieObj.id)}
      key={dieObj.id}
    />
  ));

  function hold(id) {
    setDice((oldDice) =>
      oldDice.map((die) =>
        die.id === id ? { ...die, isHeld: !die.isHeld } : die
      )
    );
  }

  return (
    <main>
      {gameWon && <Confetti />}

      <div aria-live="polite" className="sr-only">
        {gameWon ? "Game won! New Game button is focused." : ""}
      </div>

      <h1 className="title">🎲 Tenzies</h1>
      <p className="count">
        Time: {time}s ------------- Roll Count: {rollCount}
      </p>
      <p className="instructions">
        Roll until all dice are the same. Click each die to freeze it at its
        current value between rolls.
      </p>

      <div className="dice-container">{diceElements}</div>

      <button ref={buttonRef} className="roll-dice" onClick={rollDice}>
        {gameWon ? "New game" : "Roll"}
      </button>
    </main>
  );
}
