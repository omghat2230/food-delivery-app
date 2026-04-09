import React, { useContext, useEffect } from "react";
import { MdOutlineFastfood } from "react-icons/md";
import { FaSearch } from "react-icons/fa";
import { FaBagShopping } from "react-icons/fa6";
import { dataContext } from '../context/UserContext';
import { food_items } from "../food";
import { useSelector, useDispatch } from 'react-redux'


const Navbar = () => {
  const { input, setInput, setcate,showCart,setShowCart } = useContext(dataContext)

  useEffect(() => {
    const newList = food_items.filter(item =>
      item.food_name.toLowerCase().includes(input.toLowerCase())
    )
    setcate(newList)
  }, [input])


  let items= useSelector(state=>state.cart)

  return (
    <div className='w-full h-25 flex justify-between items-center px-4 md:px-8'>

      <div className='w-15 h-15 bg-white flex justify-center items-center rounded-md shadow-xl'>
        <MdOutlineFastfood className='w-8 h-8 text-green-600 cursor-pointer'/>
      </div>

      <form
        className='w-60 md:w-225 h-12 rounded-md bg-amber-50 flex items-center px-5 gap-10 shadow-xl'
        onSubmit={(e)=>e.preventDefault()}
      >
        <FaSearch className='text-green-500 w-5 h-5'/>
        <input
          className='w-full outline-none'
          type='text'
          placeholder='Search Items..'
          value={input}
          onChange={(e)=>setInput(e.target.value)}
        />
      </form>

      <div className='w-15 h-15 bg-white flex justify-center items-center rounded-md shadow-xl relative ' onClick={()=>{
        setShowCart(true)
      }}>
        <span className='absolute top-0 right-4 text-green-400 font-bold'>{items.length}</span>
        <FaBagShopping className='w-8 h-8 text-green-500 cursor-pointer' />
      </div>
    </div>
  )
}

export default Navbar
