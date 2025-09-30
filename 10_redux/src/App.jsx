import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import { increment,decrement,reset,incrementByAmount} from './features/counter/counterSlice';
import { useState } from 'react';


function App() {

  const [amount,setAmount]=useState(0);
  const count = useSelector((state) =>state.counter.value);
  const dispatch=useDispatch();
  
  function handleIncrementClick() {
   dispatch(increment());  //dispatching the increment action
  }
  function handleDecrementClick() {
   dispatch(decrement());
  }
  function handleResetClick() {
   dispatch(reset());
  }
  
  function handleInc() {
   dispatch(incrementByAmount(amount));
  }
  // adding data through payload

  return (
    <div className='container'>
      <button onClick={handleIncrementClick}>+</button>
      <p>Count: {count}</p>
      <button onClick={handleDecrementClick}>-</button><br/><br/>
      <button onClick={handleResetClick}>Reset</button><br/>
      <input 
      type='Number'
      value={amount}
      placeholder='Enter amount here'
      onChange={(e)=> setAmount(e.target.value)}
      />

      <button onClick={handleInc}>Inc by amount</button><br/>

    </div>
    // dont use handleResetClick():it'll invoke handleResetClick() immediately when the component renders, instead of passing it as a callback to be triggered on click.
  )
}

export default App
