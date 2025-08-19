import { createSlice } from "@reduxjs/toolkit";

const initialState={
    items:[],
}

export const CartSlice=createSlice({
    name:"cart",
    initialState,
    reducers:{
        add:(state,action)=>{
            state.items.push(action.payload)
        },
        remove:(state,action)=>{
            state.items = state.items.filter((item) => item.id !== action.payload);
        }
    }
})

export default CartSlice.reducer;
export const {add,remove}=CartSlice.actions;