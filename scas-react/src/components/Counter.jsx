import React, { useState } from 'react'

const Counter = () => {
    const [count, setCount] = useState(0);
  return (
    <div>
        <h1>{count}</h1>
        <button onClick={() => { if(count<10) { setCount(count+1)}}}>Increment</button>
        <button onClick={() => setCount(0)}>Reset</button>
        <button onClick={() => { if(count > 0) { setCount(count - 1) } }}>Decrement</button>
    </div>
  )
}

export default Counter