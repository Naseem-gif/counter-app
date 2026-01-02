import { useState } from 'react'

const App = () => {
  const [count, setCount] = useState(0)
  const add = () => {
    setCount(count + 1)
  }

  const sub = () => {
    if(count > 0){
      setCount(count - 1)
    }
  }

  const reset = () => {
    setCount(0)
  }

  return (
    <>
    <h1>Counter App</h1>
    <button onClick={add}>+</button>
    <h1>{count}</h1>
    <button onClick={sub}>-</button>
    <button onClick={reset}>Reset</button>
    </>
  )
}

export default App