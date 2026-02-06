import React, { useState } from "react";

function MyComponent() {
  const [count, setCount] = useState(0);

  function increment() {
    setCount(count + 1);
    setCount(count+1);

    /* 
    giving setCount two times does not increment it two times
    because it execute all setCount(count+1) and then update the count
    setCount(0+1) ; count = 0; not 1
    setCount(0+1); count = 0; not 3
    update: count = 1; not 2
    
    to solve this use this
    setCount(prevCount=>prevCount+1) // count = 1
    setCount(prevCount=>prevCount+1) // count = 2

    */
  }

  function decrement() {
    setCount(count - 1);
  }

  function reset() {
    setCount(0);
  }

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

export default MyComponent;
