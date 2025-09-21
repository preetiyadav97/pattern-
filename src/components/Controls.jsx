const Controls = ({ onStart, onStop, onReset }) => {
  return (
    <div style={{ margin: "10px 0" }}>
      <button onClick={onStart}>Start</button>
      <button onClick={onStop}>Stop</button>
      <button onClick={onReset}>Reset</button>
    </div>
  );
};

export default Controls;
