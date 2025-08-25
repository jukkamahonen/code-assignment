import * as React from 'react';
import { useState } from 'react';

export const SimpleCounter: React.FC = () => {
  const [count, setCount] = useState<number>(0);

  return (
    <div style={{ fontFamily: 'sans-serif', lineHeight: 1.4 }}>
      <p>Count: {count}</p>
      <button onClick={() => setCount((c) => c + 1)}>Increment</button>
    </div>
  );
};

export default SimpleCounter;
