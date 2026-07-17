import Timer from "../Compontents/Timer";
import Stopwatch from "../Compontents/Stopwatch";
import { useState, useEffect } from "react";
export default function Clock() {
  const [hour, setHour] = useState(new Date());
  useEffect(() => {
    const intervalId = setInterval(() => {
      setHour(new Date());
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  function formatTimer() {
    let hours = hour.getHours();
    const minutes = hour.getMinutes();
    const seconds = hour.getSeconds();
    const miridium = hours > 12 ? "PM" : "AM";
    const getUsTime = hours % 12 || 12;

    return {
      hour: padZero(getUsTime),
      minutes: padZero(minutes),
      seconds: padZero(seconds),
      mir: miridium,
    };
  }

  function padZero(number) {
    return (number < 10 ? "0" : "") + number;
  }

  return (
    <div className="mainPage">
      <h3>Clock:</h3>
      <div className="clockWrapper">
        <div className="clock">
          <div className="blockWrapper">
            <div className="lcdMirBlank lcdBlock"></div>
            <div className="lcdMir lcdBlock">
              <span>{formatTimer().mir}</span>
            </div>
          </div>
          <div className="lcdClock">
            <p>
              {formatTimer().hour}:{formatTimer().minutes}:
              {formatTimer().seconds}
            </p>
          </div>
        </div>
      </div>
      <h3>Timer:</h3>
      <Timer />
      <h3>Stopwatch:</h3>
      <Stopwatch />
    </div>
  );
}
