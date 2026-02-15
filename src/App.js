import React, { useState, useRef } from "react";
import "./App.css";

function App() {
  const [dice1, setDice1] = useState(1);
  const [dice2, setDice2] = useState(1);
  const [score1, setScore1] = useState(0);
  const [score2, setScore2] = useState(0);
  const [rolling1, setRolling1] = useState(false);
  const [rolling2, setRolling2] = useState(false);
  const [winner, setWinner] = useState("");

  // 🔊 SOUND (Proper React Way)
  const audioRef = useRef(new Audio(process.env.PUBLIC_URL + "/dice.mp3"));

  const playSound = () => {
    audioRef.current.currentTime = 0;
    audioRef.current.play().catch(() => {});
  };

  const rollDice = (player) => {
    if (winner) return; // game over stop

    playSound();

    const random = Math.floor(Math.random() * 6) + 1;

    if (player === 1) {
      setRolling1(true);
      setTimeout(() => {
        setDice1(random);
        setScore1((prev) => prev + random);
        setRolling1(false);
        checkGameOver(score1 + random, score2);
      }, 1200);
    } else {
      setRolling2(true);
      setTimeout(() => {
        setDice2(random);
        setScore2((prev) => prev + random);
        setRolling2(false);
        checkGameOver(score1, score2 + random);
      }, 1200);
    }
  };

  const checkGameOver = (s1, s2) => {
    if (s1 >= 25 && s2 >= 20) {
      if (s1 === s2) {
        setWinner("🤝 Draw! Both reached 20!");
      } else if (s1 > s2) {
        setWinner("🏆 Player 1 Wins the Game!");
      } else {
        setWinner("🏆 Player 2 Wins the Game!");
      }
    } else if (s1 >= 20) {
      setWinner("🏆 Player 1 Wins the Game!");
    } else if (s2 >= 20) {
      setWinner("🏆 Player 2 Wins the Game!");
    }
  };

  const getRotation = (num) => {
    switch (num) {
      case 1: return "rotateX(0deg) rotateY(0deg)";
      case 2: return "rotateX(-90deg)";
      case 3: return "rotateY(90deg)";
      case 4: return "rotateY(-90deg)";
      case 5: return "rotateX(90deg)";
      case 6: return "rotateY(180deg)";
      default: return "";
    }
  };

  const restartGame = () => {
    setDice1(1);
    setDice2(1);
    setScore1(0);
    setScore2(0);
    setWinner("");
  };

  return (
    <div className="container">
      <h1>🎲 3D Dice Game 🎲</h1>
      <h2>{winner}</h2>

      <div className="players">

        <div className="player">
          <h3>Player 1</h3>
          <h4>Score: {score1}</h4>

          <div className="scene">
            <div
              className={`cube ${rolling1 ? "rolling" : ""}`}
              style={{ transform: rolling1 ? "" : getRotation(dice1) }}
            >
              {[1,2,3,4,5,6].map(num => (
                <div key={num} className={`face face${num}`}>{num}</div>
              ))}
            </div>
          </div>

          <button onClick={() => rollDice(1)}>Roll</button>
        </div>

        <div className="player">
          <h3>Player 2</h3>
          <h4>Score: {score2}</h4>

          <div className="scene">
            <div
              className={`cube ${rolling2 ? "rolling" : ""}`}
              style={{ transform: rolling2 ? "" : getRotation(dice2) }}
            >
              {[1,2,3,4,5,6].map(num => (
                <div key={num} className={`face face${num}`}>{num}</div>
              ))}
            </div>
          </div>

          <button onClick={() => rollDice(2)}>Roll</button>
        </div>

      </div>

      <button onClick={restartGame} style={{marginTop:"20px"}}>
        Restart Game
      </button>
    </div>
  );
}

export default App;
