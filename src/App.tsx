import { useEffect, useState } from "react"

function App() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(5);
  }, []);

  const increaseCount = () => {
    setCount(prevState => prevState + 1);
  }
  const decreaseCount = () => {
    setCount(prevState => prevState -1);
  }
  return (
    <div>
      <p>count : {count}</p>
      <button onClick={increaseCount}>increase</button>
      <button onClick={decreaseCount}>decrease</button>
    </div>
  )
}

export default App
