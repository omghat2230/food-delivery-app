import { createSlice } from "@reduxjs/toolkit";
const cartSlice = createSlice({
  name:"cart",
  initialState:[],
  reducers:{
     AddItem: (state, action) => {
      const existItem = state.find(
        (item) => item.id === action.payload.id
      );

      if (existItem) {
        existItem.qty += 1;  
      } else {
        state.push({ ...action.payload, qty: 1 });
      }
    },
    RemoveItem:(state,action)=>{
      return state.filter((item)=>item.id!==action.payload)
    },
     IncreaseQty: (state, action) => {
      const item = state.find(i => i.id === action.payload);
      if (item) item.qty += 1;
    },

    DecreaseQty: (state, action) => {
      const item = state.find(i => i.id === action.payload);
      if (item && item.qty > 1) {
        item.qty -= 1;
      }
    }
  }
})

export const {AddItem,RemoveItem,IncreaseQty,DecreaseQty} = cartSlice.actions
export default cartSlice.reducer