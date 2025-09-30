import { useState } from 'react'
import './App.css'

function App() {

  //usestate can update "counter" everywhere in the website
  let [counter, setCounter] = useState(15) //hook example
//let counter = 5

const addValue =() =>{
  console.log("clicked")
  
  setCounter(counter+1)//can be named anything just a convention
  setCounter(counter+1)//can be named anything just a convention
  setCounter(counter+1)//can be named anything just a convention
  setCounter(counter+1)//can be named anything just a convention
  

  /*concept :from the React docs  it's called state as a snapshot.  React treats state updates as snapshots at the time an event is handled.
When you call setCounter(counter + 1) multiple times in the same event handler, React does not immediately update counter after each call. Instead:
It batches these updates for performance.
All setCounter calls in the same event handler use the same current value of counter at that point (e.g., 15 in our case).

Even though you're calling setCounter(counter + 1) five times, React batches all the updates and applies them together after the event handler finishes.
Since all the calls reference the same counter value (15), the result after batching is as if only one increment happened.
*/
setCounter(prevCounter=> prevCounter+1)//prevcounter returns the last state. prevcounter can be named anything
}

const removeVal =() =>{
setCounter(counter-1)
}
  return (
    <>
     <h1>basic counter project</h1>
     <h2>Counter value:{counter}</h2>

     <button
     onClick={addValue}>Add value{counter}</button>
     <br />
     <button
     onClick={removeVal}>Remove value</button>
    </>
  )
}

export default App
