import { useContext, useEffect, useState } from "react";
import ScoresContext from "../Context/Scores&BestContext";

const GameBody = () => {
  const [gameTiles, setGameTiles] = useState([
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
  ]);
  const { setScore, score, best, setBest } = useContext(ScoresContext);
  const [gameOver, setGameOver] = useState(false);

  function moveTiles(drc) {
    switch (drc) {
      case "left":
        setGameTiles((prev) => {
          return prev.map((row) => slideAndMergeRow(row));
        });
        break;
      case "right":
        setGameTiles((prev) =>
          prev.map((row) => slideAndMergeRow([...row].reverse()).reverse()),
        );
        break;
      case "up":
        setGameTiles((prev) => {
          const finalGrid = [];
          const uprightGrid = [];
          // Flip 1
          prev.map((row, rI) => {
            const newColumn = [];
            for (let cI = 0; cI < row.length; cI++) {
              newColumn.push(prev[cI][rI]);
            }
            finalGrid.push(newColumn);
          });

          // The Merge
          const mergedGrid = finalGrid.map((tileRow) =>
            slideAndMergeRow(tileRow),
          );

          // Flip 2
          mergedGrid.map((row, rI) => {
            const newColumn = [];
            for (let cI = 0; cI < row.length; cI++) {
              newColumn.push(mergedGrid[cI][rI]);
            }
            uprightGrid.push(newColumn);
          });
          return uprightGrid;
        });
        break;

      case "down":
        setGameTiles((prev) => {
          const finalGrid = [];
          const uprightGrid = [];
          // Flip 1
          prev.map((row, rI) => {
            const newColumn = [];
            for (let cI = 0; cI < row.length; cI++) {
              newColumn.push(prev[cI][rI]);
            }
            finalGrid.push(newColumn);
          });

          // The Merge
          const mergedGrid = finalGrid.map((tileRow) =>
            slideAndMergeRow([...tileRow].reverse()).reverse(),
          );

          // Flip 2
          mergedGrid.map((row, rI) => {
            const newColumn = [];
            for (let cI = 0; cI < row.length; cI++) {
              newColumn.push(mergedGrid[cI][rI]);
            }
            uprightGrid.push(newColumn);
          });
          return uprightGrid;
        });
        break;

      default:
        break;
    }
    spawner();
  }

  function spawner() {
    setGameTiles((prev) => {
      const emptyTiles = [];
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          if (prev[r][c] === 0) emptyTiles.push({ r, c });
        }
      }

      if (emptyTiles.length === 0) return prev;

      const { r, c } =
        emptyTiles[Math.floor(Math.random() * emptyTiles.length)];

      const newGrid = prev.map((row) => [...row]);
      newGrid[r][c] = Math.random() < 0.9 ? 2 : 4;

      if (!canMove(newGrid)) {
        setGameOver(true);
      }

      return newGrid;
    });
  }

  function canMove(grid) {
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        // 1. If there's an empty space, you can move
        if (grid[r][c] === 0) return true;

        // 2. Check horizontal neighbor (Right)
        if (c < 3 && grid[r][c] === grid[r][c + 1]) return true;

        // 3. Check vertical neighbor (Down)
        if (r < 3 && grid[r + 1][c] === grid[r][c]) return true;
      }
    }
    return false;
  }

  function slideAndMergeRow(row) {
    let newRow = row.filter((tile) => tile !== 0);
    for (let i = 0; i < newRow.length - 1; i++) {
      if (newRow[i] === newRow[i + 1]) {
        newRow[i] *= 2;
        newRow.splice(i + 1, 1);
        setScore((prev) => prev + newRow[i]);
        i++;
      }
    }
    while (newRow.length < 4) newRow.push(0);
    return newRow;
  }

  function resetGame() {
    setGameTiles([
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ]);
    setScore(0);
    setGameOver(false);
    spawner();
    spawner();
  }

  useEffect(() => {
    if (score > best) {
      setBest(score);
      localStorage.setItem("bestScore", score.toString());
    }
  }, [score, best, setBest]);

  useEffect(() => {
    spawner();
    const handleKeyDown = (event) => {
      if (
        ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.key)
      ) {
        event.preventDefault();
      }

      switch (event.key) {
        // option 1
        case "ArrowRight":
        case "d":
          moveTiles(`right`);
          break;
        case "ArrowLeft":
        case "a":
          moveTiles(`left`);
          break;
        case "ArrowUp":
        case "w":
          moveTiles(`up`);
          break;
        case "ArrowDown":
        case "s":
          moveTiles(`down`);
          break;

        default:
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="w-140 h-140 mx-auto relative mb-6">
      <div className="bg-emerald-300 w-full h-full rounded-2xl grid grid-cols-4 grid-rows-4 gap-4 overflow-hidden p-4">
        <div className="w-full bg-lime-200 rounded-2xl"></div>
        <div className="w-full bg-lime-200 rounded-2xl"></div>
        <div className="w-full bg-lime-200 rounded-2xl"></div>
        <div className="w-full bg-lime-200 rounded-2xl"></div>
        <div className="w-full bg-lime-200 rounded-2xl"></div>
        <div className="w-full bg-lime-200 rounded-2xl"></div>
        <div className="w-full bg-lime-200 rounded-2xl"></div>
        <div className="w-full bg-lime-200 rounded-2xl"></div>
        <div className="w-full bg-lime-200 rounded-2xl"></div>
        <div className="w-full bg-lime-200 rounded-2xl"></div>
        <div className="w-full bg-lime-200 rounded-2xl"></div>
        <div className="w-full bg-lime-200 rounded-2xl"></div>
        <div className="w-full bg-lime-200 rounded-2xl"></div>
        <div className="w-full bg-lime-200 rounded-2xl"></div>
        <div className="w-full bg-lime-200 rounded-2xl"></div>
        <div className="w-full bg-lime-200 rounded-2xl"></div>
      </div>
      {/*  */}
      <div className="w-140 h-140 absolute rounded-2xl grid grid-cols-4 grid-rows-4 gap-4 overflow-hidden p-4 top-0">
        {gameTiles.flatMap((row, rIndex) =>
          row.map((tile, cIndex) => {
            if (tile !== 0) {
              return (
                <div
                  key={`${rIndex}-${cIndex}`}
                  style={{
                    gridColumnStart: cIndex + 1,
                    gridRowStart: rIndex + 1,
                  }}
                  className={`tile x${tile > 4096 ? 4096 : tile}`}
                >
                  {tile}
                </div>
              );
            }
            return null;
          }),
        )}
      </div>
      {/* game over display */}
      {gameOver && (
        <div className="w-140 h-140 absolute rounded-2xl overflow-hidden p-4 top-0 bg-emerald-100/75 flex justify-center items-center flex-col gap-4 text-emerald-600">
          <h1 className="font-bold text-5xl ">Game Over !!!</h1>
          <p className="text-xl font-light">
            Your Best Score is:{" "}
            <span className="text-2xl font-bold">{best}</span>
          </p>
          <button
            className="bg-emerald-800 text-center w-40 h-10 rounded-lg text-emerald-50 cursor-pointer transition-all duration-200 hover:opacity-90 font-medium"
            onClick={resetGame}
          >
            Try Again
          </button>
        </div>
      )}
    </div>
  );
};

export default GameBody;
