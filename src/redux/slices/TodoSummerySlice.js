import { createSlice } from "@reduxjs/toolkit";

 export const profileSlice = createSlice({
    name: "summery",
    initialState: {
        total: [],
    },
    reducers:{
        addAllTodos(state,action){
            state.total= action.payload
        }
    }
 })
 export const {addAllTodos} = profileSlice.actions
 export default profileSlice.reducer