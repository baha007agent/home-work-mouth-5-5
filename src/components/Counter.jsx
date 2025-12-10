import React, { useCallback, useState } from 'react';
import ChildButton from './ChildButton';

export default function Counter() {
  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  return (
    <div>
      <h2>{count}</h2>
      <ChildButton onClick={handleClick} label="click me" />
    </div>
  );
}
