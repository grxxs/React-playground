import { useState, useEffect, useRef } from "react";
import { FaPlay, FaPause } from "react-icons/fa";
import { LuTimerReset } from "react-icons/lu";

export default function Stopwatch() {
  const [isRunning, setIsRunning] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  let intervalIdRef = useRef(0);
  let currentTimeRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      intervalIdRef.current = setInterval(() => {
        setElapsedTime(Date.now() - currentTimeRef.current);
      }, 10);
    }

    return () => {
      clearInterval(intervalIdRef.current);
    };
  }, [isRunning]);

  function startStopwatch() {
    currentTimeRef.current = Date.now() - elapsedTime;
    setIsRunning(true);
  }

  function resetStopwatch() {
    setElapsedTime(0);
    setIsRunning(false);
  }

  function stopStopwatch() {
    setIsRunning(false);
  }

  function drawStopwatchValues() {
    let hours = Math.floor(elapsedTime / 3600000);
    let minutes = Math.floor((elapsedTime / 60000) % 60);
    let seconds = Math.floor((elapsedTime / 1000) % 60);
    let miliseconds = Math.floor((elapsedTime % 1000) / 10);

    return [hours, minutes, seconds, miliseconds]
      .map((time) => String(time).padStart(2, "0"))
      .join(":");
  }

  return (
    <>
      <div className="clockWrapper">
        <div className="clock">
          <div className="blockWrapper">
            <div className="lcdMir lcdBlock">
              {isRunning ? (
                <button onClick={stopStopwatch} className="timerActionButton">
                  <FaPause />
                </button>
              ) : (
                <button onClick={startStopwatch} className="timerActionButton">
                  <FaPlay />
                </button>
              )}
            </div>
            <button onClick={resetStopwatch} className="timerActionButton">
              <LuTimerReset />
            </button>
          </div>
          <div className="lcdClock">
            <p className="stopwatchText">{drawStopwatchValues()}</p>
          </div>
        </div>
      </div>
    </>
  );
}
