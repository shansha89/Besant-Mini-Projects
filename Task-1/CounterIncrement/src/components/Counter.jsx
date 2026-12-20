import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  let increment = () =>{

    if(count === 10){
        setCount(0)
    }else{
        setCount(count+1)
    }
    
  }

  let decrement = () => {
    if(count <= 0){
        setCount(0)
    }else{
        setCount(count-1)
    }
    
  }

  return (
    <div>
      <h1>Count - {count}</h1>
      <button onClick={increment}>Increment</button>&nbsp;
      <button onClick={decrement}>Decrement</button>
    </div>
  );
}

export default Counter;
