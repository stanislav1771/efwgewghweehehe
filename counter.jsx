import React, { useState } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Счётчик</h2>
      <p>Значение: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Увеличить на 1
      </button>
    </div>
  );
};

export default Counter;