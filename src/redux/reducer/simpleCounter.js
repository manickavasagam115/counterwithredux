import { createSlice } from "@reduxjs/toolkit";

const counter = createSlice(
    {
        name: 'counter',
        initialState: 0,
        reducers:{
            inc:(state)=>state+1,
            dec:(state)=>state-1
            
        }
    }
)

export default counter.reducer;
export const {inc,dec} = counter.actions;