import './App.css'
import { useState, useEffect, useRef } from "react";
import Grid from "./components/Grid";
import Controls from "./components/Controls";
import { generateGrid, moveRedCells } from './utils/pattern';

function App() {
  const [rows, setRows] = useState(20);
  const [cols, setCols] = useState(10);
  const [grid, setGrid] = useState(generateGrid(20, 10));
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);

  // Re-generate grid when size changes
  useEffect(() => {
    setGrid(generateGrid(rows, cols));
  }, [rows, cols]);

  const start = () => {
    if (!running) {
      setRunning(true);
      intervalRef.current = setInterval(() => {
        setGrid(prev => moveRedCells(prev));
      }, 500);
    }
  };

  const stop = () => {
    setRunning(false);
    clearInterval(intervalRef.current);
  };

  const reset = () => {
    stop();
    setGrid(generateGrid(rows, cols));
  };

  return (
    <>
      <div>
        <Controls
          setRows={setRows}
          setCols={setCols}
          onStart={start}
          onStop={stop}
          onReset={reset}
        />
        <Grid grid={grid} />
      </div>
    </>
  )
}

export default App
