import { combineReducers } from "@reduxjs/toolkit";
import userReducer from './userReducer'
import counter from "./simpleCounter";

const rootReducer = combineReducers(
    {
        employee:userReducer,
        counter:counter
    }
)

export default rootReducer;