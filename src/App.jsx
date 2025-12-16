import countStore from "./store/store"

function App() {
  const count = countStore(store => store.count);
  const incrementCount = countStore(s => s.incrementCount);
  const decrementCount = countStore(s => s.decrementCount);
  const decrementCountFive = countStore(s => s.decrementCountFive);
  const incrementCountFive = countStore(s => s.incrementCountFive);
  const reset = countStore(s => s.reset);
  return (
    <>
  <h1>{count}</h1>
  <button onClick={()=>{
    incrementCount()
  }}>+</button>

  <button onClick={()=>{
    decrementCount()
  }}>-</button>
  <button onClick={()=>{
    decrementCountFive()
  }}>-5</button>
  <button onClick={()=>{
    incrementCountFive()
  }}>+5</button>
  <button onClick={()=>{
    reset()
  }}>reset</button>
    </>
  )
}

export default App
