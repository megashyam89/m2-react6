import React, { useState } from "react";

const CounterChild = ({ count, increment, decrement }) => {
  return (
    <div style={{ margin: "10px", padding: "10px", border: "1px solid gray" }}>
      <h2>Counter: {count}</h2>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
    </div>
  );
};


const CounterParent = () => {
  const [count, setCount] = useState(0);

  const increment = () => setCount((prev) => prev + 1);
  const decrement = () => setCount((prev) => prev - 1);

  return (
    <div>
      <h1>Shared Counter Example</h1>
      <CounterChild count={count} increment={increment} decrement={decrement} />
      <CounterChild count={count} increment={increment} decrement={decrement} />
    </div>
  );
};

export default CounterParent;

