import { configureStore } from '@reduxjs/toolkit'
import { Provider } from 'react-redux'
import cartSlice from "./cardSlice"

export const store = configureStore({
  reducer:{
    cart:cartSlice
  } 
})