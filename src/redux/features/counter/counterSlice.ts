import { createSlice, type PayloadAction } from "@reduxjs/toolkit";



export interface CounterState {
  value: number
}

const initialState: CounterState = {
  value: 0,
}


const counterSlice=createSlice({
    name:'counter',
    initialState,
    reducers:{

        increment:(state)=>{
            state.value=state.value+1

        },
         decrement:(state)=>{
            state.value=state.value-1

        },

         incrementByValue:(state,actions:PayloadAction <number>)=>{


            console.log(actions)
            state.value=state.value+actions.payload

        }
        
        
    }
})



export const {decrement,increment,incrementByValue} =counterSlice.actions



export default counterSlice.reducer