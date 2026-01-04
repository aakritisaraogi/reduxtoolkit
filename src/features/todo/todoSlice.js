//used to name Slice to say that we are using ReduxTookit
import { createSlice, nanoid } from "@reduxjs/toolkit";
//nanoid will generate unique ids

const initialState={
    todos:[{id:1, text: "Hello"}]
}//this can be an array or can be an object

export const todoSlice=createSlice({
    name: 'todo',
    initialState,
    reducers:{
        //this contains properties and functions
        addTodo:(state, action)=>{
            const todo={
                id: nanoid(),
                text: action.payload
            }
            state.todos.push(todo)
        },
        removeTodo:(state,action)=>{
            //in state u get the current state of the object which initially is set to initialState
            //action is the data which is being passed
            state.todos=state.todos.filter((todo)=>todo.id!==action.payload)

        },
    }
})

export const {addTodo, removeTodo}=todoSlice.actions
export default todoSlice.reducer