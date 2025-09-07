import React, { useState } from "react";

const EvenOddCounter = () => {
  const [count, setCount] = useState(0);

  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => prev - 1);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Even/Odd Counter</h2>
      <p>Counter: {count}</p>
      <p>{count % 2 === 0 ? "Even Number" : "Odd Number"}</p>
      <button onClick={increment} style={{ marginRight: "10px" }}>Increment</button>
      <button onClick={decrement}>Decrement</button>
    </div>
  );
};

export default EvenOddCounter;

