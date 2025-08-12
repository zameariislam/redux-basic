
import  { decrement, increment, incrementByValue } from "./redux/features/counter/counterSlice"
import { useAppDispatch, useAppSelector } from "./redux/hooks"



function App() {

  const dispatch=useAppDispatch()
  const {value}=useAppSelector((state)=>state.counter)


  const handleIncrement=()=>{

    dispatch(increment())

  }
    const handleDecrement=()=>{

    dispatch(decrement())

  }

    const handleIncrementByValue=(count:number)=>{

    dispatch(incrementByValue(count))

  }
 

  return (
    <>
      <div>
        <h1>Counter  {value}</h1>

        <button onClick={handleIncrement} >increment</button>
        <button onClick={handleDecrement} >decrement</button>
         <button onClick={()=>handleIncrementByValue(5)} >incrementByValue</button>
          
       
        
      </div>
     
    </>
  )
}

export default App
