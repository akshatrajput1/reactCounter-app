import React from "react";
import { useState } from "react";

const App = () => {
  const [num, setNum] = useState(0);

  function increment() {
    setNum(num + 1);
  }
  function decrement() {
    setNum((prev) => {
      if (prev > 0) return prev - 1;
      return 0;
    });
  }

  return (
    <div className="counterControl">
      <div className="counterBox">
        <h1>{num}</h1>
        <button onClick={increment}>Increase</button>
        <button onClick={decrement} disabled={num === 0}>
          Decrease
        </button>
      </div>
    </div>
  );
};

export default App;
