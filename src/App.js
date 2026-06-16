import { useEffect, useState } from "react";
import { socket } from "./socket";
import Game from "./Game";

export default function App() {

  const [roomCode, setRoomCode] = useState("");
  const [inputCode, setInputCode] = useState("");

  const [started, setStarted] = useState(false);

  const [gameState, setGameState] = useState(null);

  const [side, setSide] = useState("left");

  useEffect(() => {

    socket.on("roomCreated", (code) => {
      setRoomCode(code);
      setSide("left");
    });

    socket.on("gameStart", () => {
      setStarted(true);
    });

    socket.on("gameState", (state) => {
      setGameState(state);
    });

    return () => {
      socket.off();
    };

  }, []);

  if (started && gameState) {
    return (
      <Game
        gameState={gameState}
        roomCode={roomCode}
        side={side}
        socket={socket}
      />
    );
  }

  return (
    <div style={{ padding: 40 }}>

      <h1>Multiplayer Pong</h1>

      <button
        onClick={() => socket.emit("createRoom")}
      >
        Create Room
      </button>

      {roomCode && (
        <h2>
          Room Code: {roomCode}
        </h2>
      )}

      <br /><br />

      <input
        value={inputCode}
        onChange={(e) =>
          setInputCode(e.target.value.toUpperCase())
        }
        placeholder="Room Code"
      />

      <button
        onClick={() => {
          setRoomCode(inputCode);
          setSide("right");
          socket.emit("joinRoom", inputCode);
        }}
      >
        Join Room
      </button>

    </div>
  );
}