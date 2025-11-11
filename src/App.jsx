import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [timeRemaining, setTimeRemaining] = useState(600);
  const [isRunning, setIsRunning] = useState(true);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  useEffect(() => {
    let intervalId;
    if (isRunning && timeRemaining > 0) {
      intervalId = setInterval(() => setTimeRemaining((prev) => prev - 1), 1000);
    }
    if (timeRemaining === 0) {
      setIsRunning(false);
    }
    return () => clearInterval(intervalId);
  }, [isRunning, timeRemaining]);

  return (
    <div className="container">
      <h1>⏳ Event Countdown</h1>
      <div className="timer">{formatTime(timeRemaining)}</div>
      <button onClick={() => setIsRunning(!isRunning)}>
        {isRunning ? "Pause" : "Resume"}
      </button>
    </div>
  );
}

export default App;
