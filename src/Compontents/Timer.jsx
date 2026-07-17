import { useState, useEffect, useRef } from "react";
import { FaPlay, FaPause } from "react-icons/fa";
import { LuTimerReset } from "react-icons/lu";

export default function Timer() {
  const [timerTime, setTimerTime] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [isRunning, setIsRunning] = useState(false);
  const [measuredTime, setMeasuredTime] = useState(0);
  let timeRef = useRef(null);
  let intervalIdRef = useRef(0);
  let passedTime = useRef(0);

  useEffect(() => {
    if (isRunning) {
      intervalIdRef.current = setInterval(() => {
        passedTime.current = timeRef.current - Date.now();
        if (passedTime.current >= 0) {
          setMeasuredTime(passedTime.current);
        }
      }, 10);
    }
    return () => clearInterval(intervalIdRef.current);
  }, [isRunning]);

  function startTimer() {
    if (passedTime.current === 0) {
      timeRef.current =
        Date.now() +
        timerTime.hours * 3600000 +
        timerTime.minutes * 60000 +
        timerTime.seconds * 1000;
    } else {
      timeRef.current = Date.now() + passedTime.current;
    }

    setIsRunning(true);
  }

  function stopTimer() {
    setIsRunning(false);
  }

  function resetTimer() {
    setMeasuredTime(0);
    passedTime.current = 0;
    setIsRunning(false);
    setTimerTime({ hours: 0, minutes: 0, seconds: 0 });
  }

  function setTimer(e) {
    setTimerTime((t) => ({ ...t, [e.target.name]: e.target.value }));
  }

  function showTimer() {
    return [timerTime.hours, timerTime.minutes, timerTime.seconds]
      .map((num) => String(num).padStart(2, "0"))
      .join(":");
  }

  function drawTimerValues() {
    let hours = Math.floor(measuredTime / 3600000);
    let minutes = Math.floor((measuredTime / 60000) % 60);
    let seconds = Math.floor((measuredTime / 1000) % 60);

    return [hours, minutes, seconds]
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
                <button onClick={stopTimer} className="timerActionButton">
                  <FaPause />
                </button>
              ) : (
                <button onClick={startTimer} className="timerActionButton">
                  <FaPlay />
                </button>
              )}
            </div>
            <div className="lcdMir lcdBlock">
              <button onClick={resetTimer} className="timerActionButton">
                <LuTimerReset />
              </button>
            </div>
          </div>
          <div className="lcdClockTimer">
            <p>{passedTime.current > 0 ? drawTimerValues() : showTimer()}</p>
          </div>
        </div>
      </div>
      <div className="component">
        <>
          <select
            name="hours"
            id="hours"
            disabled={passedTime.current > 0 && true}
            onChange={(e) => setTimer(e)}
            value={timerTime.hours}
          >
            {Array.from({ length: 60 }, (_, i) => i).map((num) => (
              <option key={num} value={num}>
                {num}
              </option>
            ))}
          </select>
          <select
            name="minutes"
            id="minutes"
            disabled={passedTime.current > 0 && true}
            onChange={(e) => setTimer(e)}
            value={timerTime.minutes}
          >
            {Array.from({ length: 60 }, (_, i) => i).map((num) => (
              <option key={num} value={num}>
                {num}
              </option>
            ))}
          </select>
          <select
            name="seconds"
            id="seconds"
            disabled={passedTime.current > 0 && true}
            onChange={(e) => setTimer(e)}
            value={timerTime.seconds}
          >
            {Array.from({ length: 60 }, (_, i) => i).map((num) => (
              <option key={num} value={num}>
                {num}
              </option>
            ))}
          </select>
        </>
      </div>
    </>
  );
}
