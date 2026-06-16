import { useEffect, useRef } from "react";

export default function Game({ gameState, side, roomCode, socket }) {

  const paddleY = useRef(250);

  useEffect(() => {

    const move = (e) => {

      if (e.key === "ArrowUp") {
        paddleY.current -= 20;
      }

      if (e.key === "ArrowDown") {
        paddleY.current += 20;
      }

      socket.emit("move", {
        roomCode,
        side,
        y: paddleY.current
      });
    };

    window.addEventListener("keydown", move);

    return () =>
      window.removeEventListener("keydown", move);

  }, [roomCode, side, socket]);

  return (
    <div>

      <h2>
        {gameState.score.left} - {gameState.score.right}
      </h2>

      <svg width="800" height="500" style={{ background: "black" }}>

        <rect
          x="10"
          y={gameState.paddles.left}
          width="20"
          height="100"
          fill="white"
        />

        <rect
          x="770"
          y={gameState.paddles.right}
          width="20"
          height="100"
          fill="white"
        />

        <circle
          cx={gameState.ball.x}
          cy={gameState.ball.y}
          r="10"
          fill="white"
        />

      </svg>

    </div>
  );
}