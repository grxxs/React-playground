import { useState, useEffect, useRef } from "react";

const MOVEMENT_CONFIG = {
  1: {
    direction: "right",
    value: 1,
  },
  2: {
    direction: "left",
    value: -1,
  },
  3: {
    direction: "up",
    value: -20,
  },
  4: {
    direction: "down",
    value: 20,
  },
};

const SNAKE_DEFAULT = [43, 42, 41];

export default function Snake() {
  const [snake, setSnake] = useState(SNAKE_DEFAULT);
  const [gameRunning, setGameRunning] = useState(false);
  const [apple, setApple] = useState(-1);
  const [score, setScore] = useState(0);
  const snakeRef = useRef(SNAKE_DEFAULT);
  let applePositionRef = useRef(-1);
  let snakeDirection = useRef(1);
  let intervalGameRefId = useRef(0);
  let lockDirectionChange = useRef(false);
  let gameStartedRef = useRef(false);

  useEffect(() => {
    snakeRef.current = snake;
  }, [snake]);

  useEffect(() => {
    if (gameRunning) {
      intervalGameRefId.current = setInterval(moveSnake, 200);
    }
    return () => clearInterval(intervalGameRefId.current);
  }, [gameRunning]);

  useEffect(() => {
    let timeoutId;
    if (gameRunning && applePositionRef.current === -1) {
      timeoutId = setTimeout(() => {
        setApplePlace(snakeRef.current);
      }, 1000);
    }

    return () => clearTimeout(timeoutId);
  }, [gameRunning]);

  useEffect(() => {
    const handleKeyDown = document.addEventListener("keydown", (e) => {
      let lock = false;

      if (
        (snakeDirection.current === 1 || snakeDirection.current === 2) &&
        !lockDirectionChange.current
      ) {
        switch (e.key) {
          case "ArrowUp":
            snakeDirection.current = 3;
            lock = true;
            break;
          case "ArrowDown":
            snakeDirection.current = 4;
            lock = true;
            break;
        }
      } else if (
        (snakeDirection.current === 3 || snakeDirection.current === 4) &&
        !lockDirectionChange.current
      ) {
        switch (e.key) {
          case "ArrowRight":
            snakeDirection.current = 1;
            lock = true;
            break;
          case "ArrowLeft":
            snakeDirection.current = 2;
            lock = true;
            break;
        }
      }

      if (lock) {
        lockDirectionChange.current = true;
      }
    });
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  function setApplePlace(currentSnake) {
    let newApplePlace = getApplePlace();
    while (currentSnake.includes(newApplePlace)) {
      newApplePlace = getApplePlace();
    }

    setApple(newApplePlace);
    applePositionRef.current = newApplePlace;
  }

  function getApplePlace() {
    return Math.floor(Math.random() * 400);
  }

  function moveSnake() {
    const movement = MOVEMENT_CONFIG[snakeDirection.current];

    let currentSnake = [...snakeRef.current];
    let snakeWithourHead = currentSnake.slice(1, -1);
    let snakeHead = currentSnake[0];
    let headNewPosition = snakeHead + movement.value;
    let hitWall = false;
    if (movement.direction === "right" && snakeHead % 20 === 19) hitWall = true;
    if (movement.direction === "left" && snakeHead % 20 === 0) hitWall = true;
    if (movement.direction === "up" && headNewPosition < 0) hitWall = true;
    if (movement.direction === "down" && headNewPosition > 399) hitWall = true;
    if (hitWall) {
      setGameRunning(false);
      return;
    }
    if (snakeWithourHead.includes(headNewPosition)) {
      setGameRunning(false);
      return;
    }
    currentSnake.unshift(headNewPosition);
    if (headNewPosition === applePositionRef.current) {
      setApplePlace(currentSnake);
      setScore((currentSnake.length - 3) * 10);
    } else {
      currentSnake.pop();
    }

    setSnake(currentSnake);
    lockDirectionChange.current = false;
  }

  return (
    <div className="mainPage">
      <div className="gameWrapper">
        <div className="gameBoard">
          <div
            className={`${!gameRunning && !gameStartedRef.current ? `gameMenu` : `gameMenuGameRunning `}`}
          >
            <h1 className="menuText">Snake</h1>
            <button
              onClick={() => {
                setGameRunning((prev) => !prev);
                gameStartedRef.current = true;
              }}
              className="menuButton"
            >
              Start
            </button>
          </div>
          <div
            className={`${!gameRunning && gameStartedRef.current ? `gameOver` : `gameOverHidden`}`}
          >
            <h1 className="menuText">GAME OVER</h1>
            <h2 className="menuText">Score: {score}</h2>
            <button
              onClick={() => {
                setSnake(SNAKE_DEFAULT);
                snakeDirection.current = 1;
                setApple(-1);
                applePositionRef.current = -1;
                setScore(0);
                gameStartedRef.current = false;
              }}
              className="menuButton"
            >
              Try Again
            </button>
          </div>
          {Array.from({ length: 400 }, (_, i) => i).map((_, cellIndex) => (
            <div
              className={`gameCell ${snake.includes(cellIndex) && gameStartedRef.current ? `snakeOnCell` : ""} 
               ${snake.includes(cellIndex) && gameStartedRef.current && !gameRunning ? `snakeOnDeath` : ""}
               ${apple === cellIndex && gameStartedRef.current && !gameRunning ? `appleOnDeath` : ""}
               ${apple === cellIndex && gameStartedRef.current ? `appleOnCell` : ""}`}
              key={cellIndex}
            ></div>
          ))}
        </div>
      </div>
      <h2 className="menuText scoreCounter">{`${gameRunning ? `Score: ${score}` : ``}`}</h2>
    </div>
  );
}
