import { useEffect, useState } from "react";
import "./components.css";

function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) {
      return;
    }

    const intervalId = setInterval(() => {
      setSeconds((prevSeconds) => prevSeconds + 1);
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, [isRunning]);

  const handleStart = () => {
    setIsRunning(true);
  };

  const handleStop = () => {
    setIsRunning(false);
  };

  const handleBackward = () => {
    setSeconds((prevSeconds) => Math.max(0, prevSeconds - 10));
  };

  const handleForward = () => {
    setSeconds((prevSeconds) => prevSeconds + 10);
  };

  const minutes = String(Math.floor(seconds / 60)).padStart(2, "0");
  const remainingSeconds = String(seconds % 60).padStart(2, "0");

  return (
    <section className="timer">
      <div className="timer__header">
        <h2 className="timer__title">TIMER</h2>
      </div>
      
      <p className="timer__display" aria-live="polite">
        {minutes}:{remainingSeconds}
      </p>

      <div className="timer__controls">
        <button type="button" onClick={handleBackward}>
          -10 sec
        </button>

        <button type="button" onClick={handleStart}>
          Start
        </button>

        <button type="button" onClick={handleStop}>
          Stop
        </button>

        <button type="button" onClick={handleForward}>
          +10 sec
        </button>
      </div>
    </section>
  );
}

export default Timer;
