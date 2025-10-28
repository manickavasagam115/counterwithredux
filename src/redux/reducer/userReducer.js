import { createSlice } from "@reduxjs/toolkit";

let initialState = [{
    name: "manick",
    company: "Novac"
}]
const userReducer = createSlice(
    {
        name: "employee",
        initialState: [{
            name: "manick",
            company: "Novac"
        }],
        reducers: {
            addStudent: (state, action) => {
                state.push(action.payload)
            }
        }
    }
)

// 2 exports
// action 
// reducer itself
export const { addStudent } = userReducer.actions;
export default userReducer.reducer;

