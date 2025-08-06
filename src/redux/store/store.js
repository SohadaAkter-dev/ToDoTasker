import { configureStore } from "@reduxjs/toolkit";
import profileSlice from "../slices/profileSlice";
import todoSlice from "../slices/todoSlice"; 
import TodoSummerySlice from "../slices/TodoSummerySlice";

export const store = configureStore({
    reducer:{
        profile: profileSlice,
        todo: todoSlice,
        allTodos: TodoSummerySlice
    }
})