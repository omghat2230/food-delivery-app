import React, { createContext, useState } from 'react'
import { food_items } from '../food'

export const dataContext = createContext()

const UserContext = ({ children }) => {
  const [input, setInput] = useState('')
  const [cate, setcate] = useState(food_items)
  const [showCart,setShowCart] = useState(false)

  return (
    <dataContext.Provider value={{ input, setInput, cate, setcate,showCart,setShowCart }}>
      {children}
    </dataContext.Provider>
  )
}

export default UserContext
