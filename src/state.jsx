// Counter.jsx
import React, { useState } from 'react';

const Counter = () => {
  // Declare a state variable "count" with initial value 0
  const [count, setCount] = useState(0);

  // Handlers to update the counter
  const increase = () => setCount(count + 1);
  const decrease = () => setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <div className="text-center mt-10">
      <h1 className="text-3xl font-bold mb-4">Counter: {count}</h1>
      <div className="space-x-2">
        <button onClick={increase} className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded">
          +
        </button>
        <button onClick={decrease} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded">
          -
        </button>
        <button onClick={reset} className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded">
          Reset
        </button>
      </div>
    </div>
  );
};

export default Counter;
