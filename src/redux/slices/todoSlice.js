import { createSlice } from "@reduxjs/toolkit";

export const todoSlice = createSlice({
    name: "todo",
    initialState: {
        newTodos: [],
        progressTodos: [],
        completeTodos: [],
        cancelTodos: []
    },
    reducers:{
        createNewTodo:(state,action)=>{
            state.newTodos= action.payload
        },
        createProgressTodo:(state,action)=>{
            state.progressTodos= action.payload
        },
        createCompleteTodo:(state,action)=>{
            state.completeTodos= action.payload
        },
        createcancelTodo:(state,action)=>{
            state.cancelTodos= action.payload
        }
    }
})
export const {createNewTodo,createProgressTodo,createCompleteTodo,createcancelTodo} = todoSlice.actions
export default todoSlice.reducer