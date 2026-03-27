import React, { useState } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="p-4 border rounded">
      <h2 className="text-xl">Counter: {count}</h2>
      <button
        onClick={() => setCount(count + 1)}
        className="mt-2 px-4 py-2 bg-green-500 text-white rounded"
      >
        Increment
      </button>
    </div>
  );
};

export default Counter;
