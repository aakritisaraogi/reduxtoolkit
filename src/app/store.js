import { configureStore } from "@reduxjs/toolkit";//we have got it from redux
import todoReducer from '../features/todo/todoSlice'

export const store=configureStore({
    reducer: todoReducer
});